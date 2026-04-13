import { Body, Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { RcpValidationPipe } from '@pinarik/shared/rcp';
import {
  RABBITMQ_EXCHANGE_MAIN,
  RABBITMQ_ROUTING,
  RabbitSubscribe,
  RmqValidationPipe,
} from '@pinarik/shared/rmq';
import {
  PROFILE_CONTRACT,
  ProfileCreateContractDto,
} from '@pinarik/shared/domain/profile';
import { ProfileService } from './profile.service';

@Controller()
export class ProfileController {
  constructor(private profileService: ProfileService) {}

  @MessagePattern(PROFILE_CONTRACT.PROFILE_CREATE)
  refresh(@Body(RcpValidationPipe) data: ProfileCreateContractDto) {
    return this.profileService.create(data);
  }

  @RabbitSubscribe({
    exchange: RABBITMQ_EXCHANGE_MAIN,
    routingKey: RABBITMQ_ROUTING.AUTH_USER_CREATED,
    queue: RABBITMQ_ROUTING.PROFILE_USER_CREATED,
  })
  async onCreateUser(@Body(RmqValidationPipe) data: ProfileCreateContractDto) {
    await this.profileService.create(data);
  }
}
