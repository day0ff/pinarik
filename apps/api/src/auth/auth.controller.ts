import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiTags,
  ApiBody,
  ApiOkResponse,
  ApiOperation,
  ApiExcludeEndpoint,
  ApiBearerAuth,
  ApiCreatedResponse,
} from '@nestjs/swagger';
import { ROLES, Roles } from '@pinarik/shared/domain/roles';
import { Permissions, PERMISSIONS } from '@pinarik/shared/domain/permissions';
import type { DeviceInfoType } from '@pinarik/shared/lib/types';
import { AuthCredentialsDto, AuthRefreshTokenDto, AuthTokensDto } from './dto';
import { AuthService } from './auth.service';
import { JwtRbacGuard } from './auth.jwt.rbac.guard';
import { DeviceInfoInterceptor } from './interceptors';
import { DeviceInfo } from './decorators';
import { ApiErrorResponse } from '../decorators';
import {
  LoginUnauthorizedException, RefreshUnauthorizedException,
  RegistrationConflictException,
} from '@pinarik/shared/domain/auth';

@ApiTags('Authentication')
@Controller('auth')
@UseInterceptors(DeviceInfoInterceptor)
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  @ApiOperation({
    summary: 'Register new user',
    description: 'Register new user',
  })
  @ApiBody({ type: AuthCredentialsDto })
  @ApiOkResponse({ type: AuthTokensDto })
  @ApiErrorResponse(RegistrationConflictException)
  register(
    @Body() data: AuthCredentialsDto,
    @DeviceInfo() deviceInfo: DeviceInfoType,
  ) {
    const { email, password } = data;

    return this.authService.register({
      email,
      password,
      deviceInfo,
    });
  }

  @Post('login')
  @ApiOperation({
    summary: 'Login user',
    description: 'Login user',
  })
  @ApiBody({ type: AuthCredentialsDto })
  @ApiOkResponse({ type: AuthTokensDto })
  @ApiErrorResponse(LoginUnauthorizedException)
  login(
    @Body() data: AuthCredentialsDto,
    @DeviceInfo() deviceInfo: DeviceInfoType,
  ) {
    const { email, password } = data;

    return this.authService.login({
      email,
      password,
      deviceInfo,
    });
  }

  @UseGuards(JwtRbacGuard)
  @Post('refresh')
  @ApiOperation({
    summary: 'Refresh tokens',
    description: 'Refresh tokens',
  })
  @ApiBearerAuth()
  @ApiBody({ type: AuthRefreshTokenDto })
  @ApiOkResponse({ type: AuthTokensDto })
  @ApiErrorResponse(RefreshUnauthorizedException)
  refresh(
    @Body() data: AuthRefreshTokenDto,
    @DeviceInfo() deviceInfo: DeviceInfoType,
  ) {
    const { refreshToken } = data;

    return this.authService.refresh({ refreshToken, deviceInfo });
  }

  @UseGuards(JwtRbacGuard)
  @Post('logout')
  @ApiOperation({
    summary: 'Logout user',
    description: 'Logout user',
  })
  @ApiBearerAuth()
  @ApiBody({ type: AuthRefreshTokenDto })
  @ApiOkResponse({
    schema: {
      type: 'object',
      properties: {
        success: {
          type: 'boolean',
          example: true,
        },
      },
    },
  })
  logout(
    @Body() data: AuthRefreshTokenDto,
    @DeviceInfo() deviceInfo: DeviceInfoType,
  ) {
    const { refreshToken } = data;

    return this.authService.logout({ refreshToken, deviceInfo });
  }

  @ApiExcludeEndpoint()
  @Post('cleanup')
  @UseGuards(JwtRbacGuard)
  @Permissions(PERMISSIONS.USER_WRITE)
  @Roles(ROLES.ADMIN, ROLES.MODERATOR)
  cleanup() {
    return this.authService.cleanup();
  }
}
