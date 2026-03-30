import {
  Body,
  Controller,
  Post,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ROLES, Roles } from '@pinarik/shared/domain/roles';
import { Permissions, PERMISSIONS } from '@pinarik/shared/domain/permissions';
import type { DeviceInfoType } from '@pinarik/shared/lib/types';
import { AuthLoginDto, AuthRefreshTokenDto, AuthRegisterDto } from './dto';
import { AuthService } from './auth.service';
import { JwtRbacGuard } from './auth.jwt.rbac.guard';
import { DeviceInfoInterceptor } from './interceptors';
import { DeviceInfo } from './decorators';

@Controller('auth')
@UseInterceptors(DeviceInfoInterceptor)
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  register(
    @Body() { email, password }: AuthRegisterDto,
    @DeviceInfo() deviceInfo: DeviceInfoType,
  ) {
    return this.authService.register({
      email,
      password,
      deviceInfo,
    });
  }

  @Post('login')
  login(
    @Body() { email, password }: AuthLoginDto,
    @DeviceInfo() deviceInfo: DeviceInfoType,
  ) {
    return this.authService.login({
      email,
      password,
      deviceInfo,
    });
  }

  @UseGuards(JwtRbacGuard)
  @Post('refresh')
  refresh(
    @Body() { refreshToken }: AuthRefreshTokenDto,
    @DeviceInfo() deviceInfo: DeviceInfoType,
  ) {
    return this.authService.refresh({ refreshToken, deviceInfo });
  }

  @UseGuards(JwtRbacGuard)
  @Post('logout')
  logout(
    @Body() { refreshToken }: AuthRefreshTokenDto,
    @DeviceInfo() deviceInfo: DeviceInfoType,
  ) {
    return this.authService.logout({ refreshToken, deviceInfo });
  }

  @Post('cleanup')
  @UseGuards(JwtRbacGuard)
  @Permissions(PERMISSIONS.USER_WRITE)
  @Roles(ROLES.ADMIN, ROLES.MODERATOR)
  cleanup() {
    return this.authService.cleanup();
  }
}
