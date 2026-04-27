import { Controller, UseGuards, UseInterceptors } from '@nestjs/common';
import { AllowSelf, Roles, Permissions } from '@pinarik/shared/lib/decorators';
import { MetaContextInterceptor } from '@pinarik/shared/lib/meta';
import {
  RABBITMQ_EXCHANGE_MAIN,
  RABBITMQ_ROUTING,
  RabbitSubscribe,
  RmqRbacGuard,
  RmqValidatedPayload,
} from '@pinarik/shared/lib/rmq';
import {
  ProfileCreateContractDto,
} from '@pinarik/shared/domain/profile';
import { ROLES } from '@pinarik/shared/domain/roles';
import { PERMISSIONS } from '@pinarik/shared/domain/permissions';
import { ProfileService } from './profile.service';

@UseInterceptors(MetaContextInterceptor)
@Controller()
export class ProfileController {
  constructor(private profileService: ProfileService) {}

  @UseGuards(RmqRbacGuard)
  @AllowSelf('userId')
  @Roles(ROLES.USER)
  @Permissions(PERMISSIONS.USER_WRITE)
  @RabbitSubscribe({
    exchange: RABBITMQ_EXCHANGE_MAIN,
    routingKey: RABBITMQ_ROUTING.AUTH_USER_CREATED,
    queue: RABBITMQ_ROUTING.PROFILE_USER_CREATED,
  })
  async onCreateUser(
    @RmqValidatedPayload(ProfileCreateContractDto)
    data: ProfileCreateContractDto,
  ) {
    await this.profileService.create(data);
  }
}
