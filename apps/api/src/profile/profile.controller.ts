import {
  Body,
  Controller,
  Post,
} from '@nestjs/common';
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
import { ProfileService } from './profile.service';
import { ApiErrorResponse } from '../decorators';

@ApiTags('Profile')
@Controller('profile')
export class ProfileController {
  constructor(private profileService: ProfileService) {}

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

    return this.profileService.create({
      userId,
    });
  }
}
