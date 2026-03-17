import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { User } from './users/entities/user.entity';
import { RefreshToken } from './tokens/entities/refresh-token.entity';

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
    const payload = {
      sub: user.id,
      email: user.email,
    };

    const accessToken = this.jwtService.sign(payload, {
      expiresIn: '15m',
    });

    const refreshToken = this.jwtService.sign(payload, {
      expiresIn: '7d',
    });

    return { accessToken, refreshToken };
  }

  private async saveRefreshToken(userId: string, token: string) {
    const tokenHash = await bcrypt.hash(token, 10);

    const entity = this.refreshRepo.create({
      tokenHash,
      user: { id: userId } as any,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });

    await this.refreshRepo.save(entity);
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

      // OPTIONAL: verify token exists in DB (recommended later)

      const tokens = await this.generateTokens(user);

      return {
        success: true,
        ...tokens,
      };
    } catch {
      return { success: false, message: 'Invalid refresh token' };
    }
  }

  async register(email: string, password: string) {
    const existingUser = await this.usersRepo.findOne({
      where: { email },
    });

    if (existingUser) {
      return { success: false, message: 'User exists' };
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = this.usersRepo.create({
      email,
      password: passwordHash,
    });

    await this.usersRepo.save(user);

    const tokens = await this.generateTokens(user);

    await this.saveRefreshToken(user.id, tokens.refreshToken);

    return {
      success: true,
      ...tokens,
    };
  }

  async login(email: string, password: string) {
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

    const tokens = await this.generateTokens(user);

    await this.saveRefreshToken(user.id, tokens.refreshToken);

    return {
      success: true,
      ...tokens,
    };
  }

  logout() {
    return {
      success: true,
    };
  }
}
