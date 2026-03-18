import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { CronJobService } from './cron.service';
import { CronJobController } from './cron.controller';
import { DatabaseModule } from '@pinarik/database';
import { RefreshToken } from '../tokens/entities/refresh-token.entity';

@Module({
  imports: [
    ScheduleModule.forRoot(),
    DatabaseModule.forFeature([RefreshToken]),
  ],
  controllers: [CronJobController],
  providers: [CronJobService],
  exports: [CronJobService],
})
export class CronJobModule {}
