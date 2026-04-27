import {
  Body,
  Controller,
  HttpCode,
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
  ApiNoContentResponse,
} from '@nestjs/swagger';
import {
  AuthCredentialsDto,
  AuthLoginBadRequestExceptionData,
  AuthLogoutBadRequestExceptionData,
  AuthRefreshBadRequestExceptionData,
  AuthRefreshTokenDto,
  AuthTokensDto,
} from '@pinarik/shared/domain/auth';
import { ROLES } from '@pinarik/shared/domain/roles';
import { PERMISSIONS } from '@pinarik/shared/domain/permissions';
import { AllowSelf, Roles, Permissions } from '@pinarik/shared/lib/decorators';
import type { DeviceInfoType } from '@pinarik/shared/lib/types';
import { LoggerService } from '../logger';
import { ApiErrorResponse } from '../decorators';
import { JwtRbacGuard } from '../guards';
import { AuthService } from './auth.service';
import { DeviceInfoInterceptor } from './interceptors';
import { DeviceInfo } from './decorators';
import {
  AuthLoginUnauthorizedExceptionData,
  AuthRefreshUnauthorizedExceptionData,
  AuthRegistrationBadRequestExceptionData,
  AuthRegistrationConflictExceptionData,
} from '@pinarik/shared/domain/auth';

@ApiTags('Authentication')
@Controller('auth')
@UseInterceptors(DeviceInfoInterceptor)
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly logger: LoggerService,
  ) {
    this.logger.assign({
      context: AuthController.name,
    });
  }

  @Post('register')
  @ApiOperation({
    summary: 'Register new user',
    description: 'Register new user',
  })
  @ApiBody({ type: AuthCredentialsDto })
  @ApiCreatedResponse({
    description: 'Register new user',
    type: AuthTokensDto,
  })
  @ApiErrorResponse(AuthRegistrationBadRequestExceptionData)
  @ApiErrorResponse(AuthRegistrationConflictExceptionData)
  register(
    @Body() data: AuthCredentialsDto,
    @DeviceInfo() deviceInfo: DeviceInfoType,
  ) {
    const { email, password } = data;
    this.logger.info('User registration attempt', {
      data,
      deviceInfo,
    });

    return this.authService.registration({
      email,
      password,
      deviceInfo,
    });
  }

  @Post('login')
  @HttpCode(200)
  @ApiOperation({
    summary: 'Login user',
    description: 'Login user',
  })
  @ApiBody({ type: AuthCredentialsDto })
  @ApiOkResponse({
    description: 'Login user',
    type: AuthTokensDto,
  })
  @ApiErrorResponse(AuthLoginBadRequestExceptionData)
  @ApiErrorResponse(AuthLoginUnauthorizedExceptionData)
  login(
    @Body() data: AuthCredentialsDto,
    @DeviceInfo() deviceInfo: DeviceInfoType,
  ) {
    this.logger.info('User login attempt', {
      data,
      deviceInfo,
    });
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
  @ApiOkResponse({
    description: 'Refresh tokens',
    type: AuthTokensDto,
  })
  @ApiErrorResponse(AuthRefreshBadRequestExceptionData)
  @ApiErrorResponse(AuthRefreshUnauthorizedExceptionData)
  refresh(
    @Body() data: AuthRefreshTokenDto,
    @DeviceInfo() deviceInfo: DeviceInfoType,
  ) {
    const { refreshToken } = data;
    this.logger.debug('Token refresh attempt', {
      refreshToken,
      deviceInfo,
    });
    return this.authService.refresh({ refreshToken, deviceInfo });
  }

  @UseGuards(JwtRbacGuard)
  @HttpCode(204)
  @Post('logout')
  @ApiOperation({
    summary: 'Logout user',
    description: 'Logout user',
  })
  @ApiBearerAuth()
  @ApiBody({ type: AuthRefreshTokenDto })
  @ApiNoContentResponse({
    description: 'Logout user',
  })
  @ApiErrorResponse(AuthLogoutBadRequestExceptionData)
  logout(
    @Body() data: AuthRefreshTokenDto,
    @DeviceInfo() deviceInfo: DeviceInfoType,
  ) {
    const { refreshToken } = data;
    this.logger.info('User logout attempt', { refreshToken, deviceInfo });

    return this.authService.logout({ refreshToken, deviceInfo });
  }

  @ApiExcludeEndpoint()
  @Post('cleanup')
  @UseGuards(JwtRbacGuard)
  @Permissions(PERMISSIONS.USER_UPDATE)
  @Roles(ROLES.USER)
  cleanup() {
    return this.authService.cleanup();
  }
}
