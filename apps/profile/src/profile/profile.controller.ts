import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { ProfileService } from './profile.service';
import {
  PROFILE_CONTRACT,
  ProfileCreateContractDto,
} from '@pinarik/shared/domain/profile';

@Controller()
export class ProfileController {
  constructor(private profileService: ProfileService) {}

  @MessagePattern(PROFILE_CONTRACT.PROFILE_CREATE)
  refresh(data: ProfileCreateContractDto) {
    return this.profileService.create(data);
  }
}
