import { plainToInstance } from 'class-transformer';
import { WithExtra } from '@pinarik/shared/lib/types';
import { ProfileDto, ProfileType } from '@pinarik/shared/domain/profile';

export class ProfileMapper {
  static toResponse(profile: WithExtra<ProfileType>): ProfileDto {
    return plainToInstance(ProfileDto, profile, {
      excludeExtraneousValues: true,
    });
  }
}
