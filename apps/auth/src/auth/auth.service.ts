import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import { RpcException } from '@nestjs/microservices';
import * as bcrypt from 'bcrypt';
import { IsNull, MoreThan, Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { RefreshToken } from './entities/refresh-token.entity';
import {
  AuthLoginRequestContract,
  AuthLoginResponseContract,
  AuthRefreshTokenRequestContract,
  AuthRefreshTokenResponseContract,
  AuthRegisterRequestContract,
  AuthRegisterResponseContract,
  AuthLogoutRequestContract,
  AuthLogoutResponseContract,
} from '@pinarik/shared/domain/auth';
import { DeviceInfoType, RpcExceptionType } from '@pinarik/shared/lib/types';
import { AUTH_REFRESH_TOKEN_EXPIRATION_TIME } from './auth.conatants';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private usersRepo: Repository<User>,

    @InjectRepository(RefreshToken)
    private refreshRepo: Repository<RefreshToken>,

    private jwtService: JwtService,
  ) {}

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
  }: AuthRefreshTokenRequestContract): Promise<AuthRefreshTokenResponseContract> {
    let payload: any;

    try {
      payload = await this.jwtService.verifyAsync(refreshToken);
    } catch (e) {
      throw new RpcException({
        message: 'Token expired or invalid',
        status: 401,
      });
    }

    const user = await this.usersRepo.findOne({ where: { id: payload.sub } });

    if (!user) {
      throw new RpcException({ message: 'User not found', status: 401 });
    }

    const storedToken = await this.findValidToken(user.id, refreshToken);

    if (!storedToken) {
      throw new RpcException({
        message: 'Invalid token',
        status: 401,
      });
    }

    storedToken.revokedAt = new Date();

    await this.refreshRepo.save(storedToken);

    const tokens = await this.generateTokens(user);

    await this.saveRefreshToken(user.id, tokens.refreshToken, deviceInfo);

    return tokens;
  }

  async register({
    email,
    password,
    deviceInfo,
  }: AuthRegisterRequestContract): Promise<AuthRegisterResponseContract> {
    const existingUser = await this.usersRepo.findOne({
      where: { email },
      relations: ['roles', 'roles.permissions'],
    });

    if (existingUser) {
      throw new RpcException({
        message: 'The user with this email has already been registered',
        status: 409,
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = this.usersRepo.create({
      email,
      password: passwordHash,
      lastLoginAt: new Date(),
    });

    const savedUser = await this.usersRepo.save(user);

    const tokens = await this.generateTokens(savedUser);

    await this.saveRefreshToken(savedUser.id, tokens.refreshToken, deviceInfo);

    return tokens;
  }

  async login({
    email,
    password,
    deviceInfo,
  }: AuthLoginRequestContract): Promise<AuthLoginResponseContract> {
    const user = await this.usersRepo.findOne({
      where: { email },
      relations: ['roles', 'roles.permissions'],
    });

    if (!user) {
      throw new RpcException({
        message: 'Invalid credentials',
        status: 401,
      } satisfies RpcExceptionType);
    }

    const isValid = await bcrypt.compare(password, user.password);

    if (!isValid) {
      throw new RpcException({
        message: 'Invalid credentials',
        status: 401,
      } satisfies RpcExceptionType);
    }

    user.lastLoginAt = new Date();

    await this.usersRepo.save(user);

    const tokens = await this.generateTokens(user);

    await this.saveRefreshToken(user.id, tokens.refreshToken, deviceInfo);

    return tokens;
  }

  async logout({
    refreshToken,
  }: AuthLogoutRequestContract): Promise<AuthLogoutResponseContract> {
    try {
      const payload = this.jwtService.verify(refreshToken);

      const storedToken = await this.findValidToken(payload.sub, refreshToken);

      if (!storedToken) {
        return { success: true };
      }

      storedToken.revokedAt = new Date();

      await this.refreshRepo.save(storedToken);

      return { success: true };
    } catch {
      // TODO log error
    }

    return { success: true };
  }
}
