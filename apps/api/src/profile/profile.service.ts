import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import {
  PROFILE_CONTRACT,
  ProfileUserDto,
  ProfileCreateContractDto,
} from '@pinarik/shared/domain/profile';
import { Disabled } from '@pinarik/shared/lib/decorators';
import { RcpSender } from '@pinarik/shared/lib/rcp';
import { LoggerService } from '../logger';

@Injectable()
export class ProfileService {
  constructor(
    @Inject('PROFILE_SERVICE') private profileSender: RcpSender,
    private readonly logger: LoggerService,
  ) {
    this.logger.assign({
      context: ProfileService.name,
    });
  }

  @Disabled
  create(data: ProfileUserDto) {
    this.logger.debug('Creating user profile', data);
    return this.profileSender.send<ProfileUserDto, ProfileCreateContractDto>(
      PROFILE_CONTRACT.PROFILE_CREATE,
      data,
    );
  }
}
