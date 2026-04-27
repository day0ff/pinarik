import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from '@pinarik/database';
import { LoggerModule } from '@pinarik/shared/lib/logger';
import { MetaModule } from '@pinarik/shared/lib/meta';
import { RabbitConfigModule } from '@pinarik/shared/lib/rmq';
import { AuthModule } from './auth';
import { CronJobModule } from './cron';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DatabaseModule.forRootAsync(),
    MetaModule,
    LoggerModule,
    RabbitConfigModule.forRoot({
      serviceName: 'AUTH_MICRO_SERVICE',
    }),
    AuthModule,
    CronJobModule,
  ],
})
export class AppModule {}
