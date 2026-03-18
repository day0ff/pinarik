import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import * as useragent from 'useragent';
import { AuthService } from './auth.service';
import { JwtRbacGuard } from './auth.jwt.rbac.guard';
import { LoginDto } from '../users/dto/login.dto';
import { ROLES, Roles } from '@pinarik/shared';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  register(@Body() body: LoginDto, @Req() req: Request) {
    const { email, password } = body;
    const userAgent = useragent.parse(req.headers['user-agent']);
    const deviceInfo = {
      browser: userAgent.toAgent(),
      os: userAgent.os.toString(),
      platform: userAgent.device.toString(),
    };
    const ipAddress = req.ip;

    return this.authService.register({
      email,
      password,
      options: { deviceInfo, ipAddress },
    });
  }

  @Post('login')
  async login(@Body() body: LoginDto, @Req() req: Request) {
    const { email, password } = body;
    const userAgent = useragent.parse(req.headers['user-agent']);
    const deviceInfo = {
      browser: userAgent.toAgent(),
      os: userAgent.os.toString(),
      platform: userAgent.device.toString(),
    };
    const ipAddress = req.ip;

    return this.authService.login({
      email,
      password,
      options: { deviceInfo, ipAddress },
    });
  }

  @UseGuards(JwtRbacGuard)
  @Post('logout')
  logout(@Body('refreshToken') refreshToken: string) {
    return this.authService.logout(refreshToken);
  }

  @Post('cleanup')
  @UseGuards(JwtRbacGuard)
  @Roles(ROLES.ADMIN, ROLES.MODERATOR)
  cleanup() {
    return this.authService.cleanup();
  }
}
