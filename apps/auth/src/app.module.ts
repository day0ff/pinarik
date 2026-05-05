import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { context, propagation } from '@opentelemetry/api';
import { DatabaseModule } from '@pinarik/database';
import { LoggerModule } from '@pinarik/shared/lib/logger';
import { MetaModule } from '@pinarik/shared/lib/meta';
import { RabbitConfigModule } from '@pinarik/shared/lib/rmq';
import { AuthModule } from './auth';
import { CronJobModule } from './cron';
import { OpenTelemetryContextPropagation } from './strategies';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DatabaseModule.forRootAsync(),
    MetaModule.forRoot(OpenTelemetryContextPropagation),
    LoggerModule,
    RabbitConfigModule.forRoot({
      serviceName: 'AUTH_MICRO_SERVICE',
      publisherOptions: {
        enrichers: {
          enrichHeaders: (headers) => {
            propagation.inject(context.active(), headers);
          },
        },
      },
    }),
    AuthModule,
    CronJobModule,
  ],
})
export class AppModule {}
