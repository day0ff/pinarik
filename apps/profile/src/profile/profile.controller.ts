import { Body, Controller, UseGuards, UseInterceptors } from '@nestjs/common';
import { AllowSelf, Roles, Permissions } from '@pinarik/shared/lib/decorators';
import { MetaContextInterceptor } from '@pinarik/shared/lib/meta';
import { LoggerService } from '@pinarik/shared/lib/logger';
import {
  RABBITMQ_EXCHANGE_MAIN,
  RABBITMQ_QUEUE,
  RABBITMQ_ROUTING,
  RabbitSubscribe,
  RmqRbacGuard,
  RmqValidatedPayload,
} from '@pinarik/shared/lib/rmq';
import {
  PROFILE_CONTRACT,
  ProfileCreateContractDto,
} from '@pinarik/shared/domain/profile';
import { ROLES } from '@pinarik/shared/domain/roles';
import { PERMISSIONS } from '@pinarik/shared/domain/permissions';
import { ProfileService } from './profile.service';
import { MessagePattern } from '@nestjs/microservices';

@UseInterceptors(MetaContextInterceptor)
@Controller()
export class ProfileController {
  constructor(
    private profileService: ProfileService,
    private readonly logger: LoggerService,
  ) {
    this.logger.assign({
      context: ProfileController.name,
    });
  }

  @MessagePattern(PROFILE_CONTRACT.PROFILE_CREATE)
  refresh(
    @RmqValidatedPayload(ProfileCreateContractDto)
    data: ProfileCreateContractDto,
  ) {
    return this.profileService.create(data);
  }

  @UseGuards(RmqRbacGuard)
  @AllowSelf('userId')
  @Roles(ROLES.USER)
  @Permissions(PERMISSIONS.USER_WRITE)
  @RabbitSubscribe({
    exchange: RABBITMQ_EXCHANGE_MAIN,
    routingKey: RABBITMQ_ROUTING.AUTH_USER_CREATED,
    queue: RABBITMQ_QUEUE.PROFILE_USER_CREATED,
  })
  async onCreateUser(
    @RmqValidatedPayload(ProfileCreateContractDto)
    data: ProfileCreateContractDto,
  ) {
    this.logger.debug('Incoming profile create request', {
      userId: data.userId,
    });
    await this.profileService.create(data);
    this.logger.debug('Profile creation message processed');
  }
}
