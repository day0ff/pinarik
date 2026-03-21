import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { IsNull, MoreThan, Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { RefreshToken } from './entities/refresh-token.entity';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private usersRepo: Repository<User>,

    @InjectRepository(RefreshToken)
    private refreshRepo: Repository<RefreshToken>,

    private jwtService: JwtService,
  ) {}

  private async generateTokens(user: User) {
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
    options?: {
      deviceInfo?: any;
      ipAddress?: string;
    },
  ) {
    const existingToken = await this.refreshRepo.findOne({
      where: {
        user: { id: userId },
        deviceInfo: options?.deviceInfo,
        revokedAt: IsNull(),
      },
    });

    if (existingToken) {
      existingToken.revokedAt = new Date(); // Revoke old token
      await this.refreshRepo.save(existingToken);
    }

    const tokenHash = await bcrypt.hash(token, 10);

    const entity = this.refreshRepo.create({
      tokenHash,
      user: { id: userId } as any,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      ...options,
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

  async refresh(refreshToken: string) {
    try {
      const payload = this.jwtService.verify(refreshToken);

      const user = await this.usersRepo.findOne({
        where: { id: payload.sub },
      });

      if (!user) {
        return { success: false };
      }

      const storedToken = await this.findValidToken(user.id, refreshToken);

      if (!storedToken) {
        return { success: false, message: 'Invalid token' };
      }

      storedToken.revokedAt = new Date();
      await this.refreshRepo.save(storedToken);

      // ✅ issue new tokens
      const tokens = await this.generateTokens(user);

      // ✅ store new refresh token
      await this.saveRefreshToken(user.id, tokens.refreshToken);

      return {
        success: true,
        ...tokens,
      };
    } catch {
      return { success: false };
    }
  }

  async register(data: {
    email: string;
    password: string;
    options?: {
      deviceInfo?: any;
      ipAddress?: string;
    };
  }) {
    const { email, password, options } = data;
    const existingUser = await this.usersRepo.findOne({
      where: { email },
    });

    if (existingUser) {
      return { success: false, message: 'User exists' };
    }

    // TODO move hashing password to API-gateway
    const passwordHash = await bcrypt.hash(password, 10);

    const user = this.usersRepo.create({
      email,
      password: passwordHash,
      lastLoginAt: new Date(),
    });

    const savedUser = await this.usersRepo.save(user);

    const tokens = await this.generateTokens(savedUser);

    await this.saveRefreshToken(savedUser.id, tokens.refreshToken, options);

    return {
      success: true,
      ...tokens,
    };
  }

  async login(data: {
    email: string;
    password: string;
    options?: {
      deviceInfo?: any;
      ipAddress?: string;
    };
  }) {
    const { email, password, options } = data;
    const user = await this.usersRepo.findOne({
      where: { email },
    });

    if (!user) {
      return { success: false, message: 'Invalid credentials' };
    }

    const isValid = await bcrypt.compare(password, user.password);

    if (!isValid) {
      return { success: false, message: 'Invalid credentials' };
    }

    user.lastLoginAt = new Date();

    const savedUser = await this.usersRepo.save(user);

    const tokens = await this.generateTokens(savedUser);

    await this.saveRefreshToken(user.id, tokens.refreshToken, options);

    return {
      success: true,
      ...tokens,
    };
  }

  async logout(refreshToken: string) {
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
      return { success: true };
    }
  }
}
