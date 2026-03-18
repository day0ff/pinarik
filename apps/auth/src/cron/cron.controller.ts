import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { CronJobService } from './cron.service';

@Controller()
export class CronJobController {
  constructor(private readonly cronJobService: CronJobService) {}

  @MessagePattern('auth.cleanup')
  async handleCleanup() {
    await this.cronJobService.cleanup();
    return { success: true };
  }
}
