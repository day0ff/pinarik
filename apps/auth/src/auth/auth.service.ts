import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import { RpcException } from '@nestjs/microservices';
import * as bcrypt from 'bcrypt';
import { IsNull, MoreThan, Repository } from 'typeorm';
import {
  AuthLoginRequestContract,
  AuthLoginResponseContract,
  AuthRefreshRequestContract,
  AuthRefreshResponseContract,
  AuthRegistrationRequestContract,
  AuthRegistrationResponseContract,
  AuthLogoutRequestContract,
  AuthLogoutResponseContract,
  AuthRegistrationConflictExceptionData,
  AuthLoginUnauthorizedExceptionData,
  AuthRefreshUnauthorizedExceptionData,
} from '@pinarik/shared/domain/auth';
import { ROLES } from '@pinarik/shared/domain/roles';
import { LoggerService } from '@pinarik/shared/lib/logger';
import {
  RABBITMQ_EXCHANGE_MAIN,
  RABBITMQ_ROUTING,
  RmqPublisherService,
  UserMetaMapper,
} from '@pinarik/shared/lib/rmq';
import { DeviceInfoType } from '@pinarik/shared/lib/types';
import { User } from './entities/user.entity';
import { Role } from './entities/role.entity';
import { RefreshToken } from './entities/refresh-token.entity';
import {
  AUTH_REFRESH_TOKEN_EXPIRATION_TIME,
  AUTH_REGISTRATION_QUERY_USER_ROLE_CASH_TIME,
  AUTH_SUCCESS,
} from './auth.constants';
import { AuthTokensMapper } from './auth.tokens.mapper';

@Injectable()
export class AuthService {
  constructor(
    private readonly publisher: RmqPublisherService,

    @InjectRepository(User)
    private usersRepo: Repository<User>,

    @InjectRepository(Role)
    private roleRepository: Repository<Role>,

    @InjectRepository(RefreshToken)
    private refreshRepo: Repository<RefreshToken>,

    private jwtService: JwtService,

    private readonly logger: LoggerService,
  ) {
    this.logger.assign({
      context: AuthService.name,
    });
  }

  private async generateTokens(user: User): Promise<AuthLoginResponseContract> {
    const roles = user.roles?.map((r) => r.name) ?? [];
    const permissions =
      user.roles?.flatMap((r) => r.permissions.map((p) => p.name)) ?? [];

    const payload = {
      sub: user.id,
      email: user.email,
      roles,
      permissions,
    };

    const accessToken = this.jwtService.sign(payload, { expiresIn: '15m' });
    const refreshToken = this.jwtService.sign(payload, { expiresIn: '7d' });

    return { accessToken, refreshToken };
  }

  private async saveRefreshToken(
    userId: string,
    token: string,
    deviceInfo?: DeviceInfoType,
  ) {
    const existingToken = await this.refreshRepo.findOne({
      where: {
        user: { id: userId },
        deviceInfo,
        revokedAt: IsNull(),
      },
    });

    if (existingToken) {
      existingToken.revokedAt = new Date();
      await this.refreshRepo.save(existingToken);
    }

    const tokenHash = await bcrypt.hash(token, 10);

    const entity = this.refreshRepo.create({
      tokenHash,
      user: { id: userId } as any,
      expiresAt: new Date(Date.now() + AUTH_REFRESH_TOKEN_EXPIRATION_TIME),
      deviceInfo,
      ipAddress: deviceInfo?.ipAddress,
    });

    await this.refreshRepo.save(entity);
  }

  private async findValidToken(userId: string, token: string) {
    const tokens = await this.refreshRepo.find({
      where: {
        user: { id: userId },
        revokedAt: IsNull(),
        expiresAt: MoreThan(new Date()),
      },
      relations: ['user'],
    });

    for (const stored of tokens) {
      const match = await bcrypt.compare(token, stored.tokenHash);

      if (match) {
        return stored;
      }
    }

    return null;
  }

  async refresh({
    refreshToken,
    deviceInfo,
  }: AuthRefreshRequestContract): Promise<AuthRefreshResponseContract> {
    this.logger.debug('Token refresh attempt');
    let payload: any;

    try {
      payload = await this.jwtService.verifyAsync(refreshToken);
    } catch (e) {
      this.logger.warn('Token refresh failed: invalid token', {
        error: e.message,
      });
      throw new RpcException(AuthRefreshUnauthorizedExceptionData);
    }

    const user = await this.usersRepo.findOne({ where: { id: payload.sub } });

    if (!user) {
      this.logger.warn('Token refresh failed: user not found', {
        userId: payload.sub,
      });
      throw new RpcException(AuthRefreshUnauthorizedExceptionData);
    }

    const storedToken = await this.findValidToken(user.id, refreshToken);

    if (!storedToken) {
      this.logger.warn('Token refresh failed: stored token not found', {
        userId: user.id,
      });
      throw new RpcException(AuthRefreshUnauthorizedExceptionData);
    }

    storedToken.revokedAt = new Date();

    await this.refreshRepo.save(storedToken);

    const tokens = await this.generateTokens(user);

    await this.saveRefreshToken(user.id, tokens.refreshToken, deviceInfo);

    this.logger.info('Token refreshed successfully', { userId: user.id });

    return AuthTokensMapper.toResponse(tokens);
  }

  async registration(
    data: AuthRegistrationRequestContract,
  ): Promise<AuthRegistrationResponseContract> {
    const { email, password, deviceInfo } = data;
    this.logger.debug('Starting user registration', { email });

    const existingUser = await this.usersRepo.findOne({
      where: { email },
      relations: ['roles', 'roles.permissions'],
    });

    if (existingUser) {
      this.logger.warn('Registration failed: email already exists', { email });
      throw new RpcException(AuthRegistrationConflictExceptionData);
    }

    const userRoles = await this.roleRepository.find({
      where: {
        name: ROLES.USER,
      },
      relations: ['permissions'],
      cache: AUTH_REGISTRATION_QUERY_USER_ROLE_CASH_TIME,
    });

    const passwordHash = await bcrypt.hash(password, 10);

    const user = this.usersRepo.create({
      email,
      password: passwordHash,
      lastLoginAt: new Date(),
      roles: userRoles,
    });

    const savedUser = await this.usersRepo.save(user);

    this.logger.info('User successfully saved to DB', { userId: savedUser.id });

    const tokens = await this.generateTokens(savedUser);

    await this.saveRefreshToken(savedUser.id, tokens.refreshToken, deviceInfo);

    const plainUser = UserMetaMapper.toResponse(savedUser);

    await this.publisher.publish(
      RABBITMQ_EXCHANGE_MAIN,
      RABBITMQ_ROUTING.AUTH_USER_CREATED,
      {
        userId: savedUser.id,
      },
      {
        user: plainUser,
      },
    );

    return AuthTokensMapper.toResponse(tokens);
  }

  async login(
    data: AuthLoginRequestContract,
  ): Promise<AuthLoginResponseContract> {
    const { email, password, deviceInfo } = data;
    this.logger.debug('User login attempt', data);
    const user = await this.usersRepo.findOne({
      where: { email },
      relations: ['roles', 'roles.permissions'],
    });

    if (!user) {
      this.logger.warn('Login failed: user not found', data);
      throw new RpcException(AuthLoginUnauthorizedExceptionData);
    }

    const isValid = await bcrypt.compare(password, user.password);

    if (!isValid) {
      this.logger.warn('Login failed: invalid password', data);
      throw new RpcException(AuthLoginUnauthorizedExceptionData);
    }

    this.logger.info('User logged in successfully', { userId: user.id, email });

    user.lastLoginAt = new Date();

    await this.usersRepo.save(user);

    const tokens = await this.generateTokens(user);

    await this.saveRefreshToken(user.id, tokens.refreshToken, deviceInfo);

    return AuthTokensMapper.toResponse(tokens);
  }

  async logout({
    refreshToken,
  }: AuthLogoutRequestContract): Promise<AuthLogoutResponseContract> {
    this.logger.debug('User logout attempt');
    try {
      const payload = this.jwtService.verify(refreshToken);

      const storedToken = await this.findValidToken(payload.sub, refreshToken);

      if (!storedToken) {
        this.logger.debug('Logout: token not found, returning success', {
          userId: payload.sub,
        });
        return AUTH_SUCCESS;
      }

      storedToken.revokedAt = new Date();

      await this.refreshRepo.save(storedToken);

      this.logger.info('User logged out successfully', { userId: payload.sub });
      return AUTH_SUCCESS;
    } catch (error) {
      this.logger.warn('Logout failed', { error: error.message });
    }

    return AUTH_SUCCESS;
  }
}
