import { plainToInstance } from 'class-transformer';
import { WithExtra } from '@pinarik/shared/lib/types';
import { ProfileDto } from '@pinarik/shared/domain/profile';
import { Profile } from './entities/profile.entity';

export class ProfileMapper {
  static toResponse(profile: WithExtra<Profile>): ProfileDto {
    return plainToInstance(ProfileDto, profile, {
      excludeExtraneousValues: true,
    });
  }
}
