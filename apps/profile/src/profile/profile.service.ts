import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { RpcException } from '@nestjs/microservices';
import { Repository } from 'typeorm';
import {
  ProfileAvatarNotFoundExceptionData,
  ProfileCreateConflictExceptionData,
  ProfileCreateRequestContract,
  ProfileCreateResponseContract,
} from '@pinarik/shared/domain/profile';
import { AVATARS } from '@pinarik/shared/lib/avatar';
import { Profile } from './entities/profile.entity';
import { Avatar } from './entities/avatar.entity';
import { PROFILE_CREATE_QUERY_AVATAR_CASH_TIME } from './profile.constats';
import { ProfileMapper } from './profile.mapper';

@Injectable()
export class ProfileService {
  constructor(
    @InjectRepository(Profile)
    private profileRepo: Repository<Profile>,

    @InjectRepository(Avatar)
    private avatarRepo: Repository<Avatar>,
  ) {}

  async create(
    data: ProfileCreateRequestContract,
  ): Promise<ProfileCreateResponseContract> {
    const { userId } = data;

    const existingProfile = await this.profileRepo.findOne({
      where: { userId },
      relations: ['avatar'],
    });

    if (existingProfile) {
      throw new RpcException(ProfileCreateConflictExceptionData);
    }

    const avatar = await this.avatarRepo.findOne({
      where: { name: AVATARS.BRONZE },
      cache: PROFILE_CREATE_QUERY_AVATAR_CASH_TIME,
    });

    if (!avatar) {
      throw new RpcException(ProfileAvatarNotFoundExceptionData);
    }

    const profile = this.profileRepo.create({
      userId,
      avatar,
    });
    const savedProfile = await this.profileRepo.save(profile);

    return ProfileMapper.toResponse(savedProfile);
  }
}
