import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import { UAParser  } from 'ua-parser-js';
import { ROLES, Roles } from '@pinarik/shared/domain/roles';
import { AuthService } from './auth.service';
import { JwtRbacGuard } from './auth.jwt.rbac.guard';
import { LoginDto } from '../users/dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  private getDeviceInfo(req: Request) {
    const ua = new UAParser(req.headers['user-agent']).getResult();
    return {
      browser: `${ua.browser.name} ${ua.browser.version}`,
      os: `${ua.os.name} ${ua.os.version}`,
      platform: ua.device.model || 'Desktop',
      ipAddress: req.ip,
    };
  }

  @Post('register')
  register(@Body() body: LoginDto, @Req() req: Request) {
    const { email, password } = body;
    const deviceInfo = this.getDeviceInfo(req);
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
    const deviceInfo = this.getDeviceInfo(req);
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
