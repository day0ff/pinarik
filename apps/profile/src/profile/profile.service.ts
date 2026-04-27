import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  ProfileCreateRequestContract,
  ProfileCreateResponseContract,
} from '@pinarik/shared/domain/profile';
import { AVATARS } from '@pinarik/shared/domain/avatar';
import { SilentWorkerError } from '@pinarik/shared/lib/rmq';
import { LoggerService } from '@pinarik/shared/lib/logger';
import { Profile } from './entities/profile.entity';
import { Avatar } from './entities/avatar.entity';
import { PROFILE_CREATE_QUERY_AVATAR_CASH_TIME } from './profile.constats';
import { ProfileMapper } from './profile.mapper';

@Injectable()
export class ProfileService {
  constructor(
    private readonly logger: LoggerService,
    @InjectRepository(Profile)
    private profileRepo: Repository<Profile>,

    @InjectRepository(Avatar)
    private avatarRepo: Repository<Avatar>,
  ) {
    this.logger.assign({
      context: ProfileService.name,
    });
  }

  async create(
    data: ProfileCreateRequestContract,
  ): Promise<ProfileCreateResponseContract> {
    const { userId } = data;
    this.logger.debug('Creating user profile', { userId });

    const existingProfile = await this.profileRepo.findOne({
      where: { userId },
      relations: ['avatar'],
    });

    if (existingProfile) {
      this.logger.warn('Profile creation failed: profile already exists', {
        userId,
      });
      throw new SilentWorkerError(
        "The user's profile has already been created",
      );
    }

    const avatar = await this.avatarRepo.findOne({
      where: { name: AVATARS.BRONZE },
      cache: PROFILE_CREATE_QUERY_AVATAR_CASH_TIME,
    });

    if (!avatar) {
      this.logger.error('Profile creation failed: avatar not found', {
        avatarName: AVATARS.BRONZE,
      });
      throw new SilentWorkerError('Avatar not found');
    }

    const profile = this.profileRepo.create({
      userId,
      avatar,
    });

    const savedProfile = await this.profileRepo.save(profile);
    this.logger.info('User profile created successfully', {
      userId,
      profileId: savedProfile.id,
    });

    return ProfileMapper.toResponse(savedProfile);
  }
}
