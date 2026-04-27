import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import {
  PROFILE_CONTRACT,
  ProfileUserDto,
  ProfileCreateContractDto,
} from '@pinarik/shared/domain/profile';
import { Disabled } from '@pinarik/shared/lib/decorators';

@Injectable()
export class ProfileService {
  constructor(@Inject('PROFILE_SERVICE') private authClient: ClientProxy) {}

  @Disabled
  create(data: ProfileUserDto) {
    return this.authClient.send<ProfileUserDto, ProfileCreateContractDto>(
      PROFILE_CONTRACT.PROFILE_CREATE,
      data,
    );
  }
}
