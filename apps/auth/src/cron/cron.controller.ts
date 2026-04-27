import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { LoggerService } from '@pinarik/shared/lib/logger';
import { CronJobService } from './cron.service';

@Controller()
export class CronJobController {
  constructor(
    private readonly cronJobService: CronJobService,
    private readonly logger: LoggerService,
  ) {
    this.logger.assign({
      context: CronJobController.name,
    });
  }

  @MessagePattern('auth.cleanup')
  async handleCleanup() {
    this.logger.debug('Cleanup request received');
    await this.cronJobService.cleanup();
    this.logger.debug('Cleanup completed successfully');
    return { success: true };
  }
}
