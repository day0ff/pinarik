import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from '@pinarik/database';
import { RabbitConfigModule } from '@pinarik/shared/rmq';
import { AuthModule } from './auth';
import { CronJobModule } from './cron';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DatabaseModule.forRootAsync(),
    RabbitConfigModule,
    AuthModule,
    CronJobModule,
  ],
})
export class AppModule {}
