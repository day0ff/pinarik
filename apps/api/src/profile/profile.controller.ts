import { Body, Controller, Post, UseInterceptors } from '@nestjs/common';
import {
  ApiTags,
  ApiBody,
  ApiOperation,
  ApiCreatedResponse,
  ApiExcludeEndpoint,
} from '@nestjs/swagger';
import {
  ProfileUserDto,
  ProfileDto,
  ProfileAvatarNotFoundExceptionData,
  ProfileCreateBadRequestExceptionData,
  ProfileCreateConflictExceptionData,
} from '@pinarik/shared/domain/profile';
import { LoggerService } from '../logger';
import { ProfileService } from './profile.service';
import { ApiErrorResponse } from '../decorators';
import { DeviceInfoInterceptor } from '../auth/interceptors';

@ApiTags('Profile')
@Controller('profile')
@UseInterceptors(DeviceInfoInterceptor)
export class ProfileController {
  constructor(
    private profileService: ProfileService,
    private readonly logger: LoggerService,
  ) {
    this.logger.assign({
      context: ProfileController.name,
    });
  }

  @ApiExcludeEndpoint()
  @Post('create')
  @ApiOperation({
    summary: 'Create user profile',
    description: 'Create user profile',
  })
  @ApiBody({ type: ProfileUserDto })
  @ApiCreatedResponse({
    description: 'Create user profile',
    type: ProfileDto,
  })
  @ApiErrorResponse(ProfileCreateBadRequestExceptionData)
  @ApiErrorResponse(ProfileCreateConflictExceptionData)
  @ApiErrorResponse(ProfileAvatarNotFoundExceptionData)
  register(@Body() data: ProfileUserDto) {
    const { userId } = data;
    this.logger.info('Profile creation initiated', data);
    return this.profileService.create({
      userId,
    });
  }
}
