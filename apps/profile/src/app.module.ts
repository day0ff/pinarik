import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from '@pinarik/database';
import { LoggerModule } from '@pinarik/shared/lib/logger';
import { MetaModule } from '@pinarik/shared/lib/meta';
import { RabbitConfigModule } from '@pinarik/shared/lib/rmq';
import { ProfileModule } from './profile';
import { context, propagation } from '@opentelemetry/api';
import { OpenTelemetryContextPropagation } from './strategies';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DatabaseModule.forRootAsync(),
    LoggerModule,
    MetaModule.forRoot(OpenTelemetryContextPropagation),
    RabbitConfigModule.forRoot({
      serviceName: 'PROFILE_MICRO_SERVICE',
      publisherOptions: {
        enrichers: {
          enrichHeaders: (headers) => {
            propagation.inject(context.active(), headers);
          },
        },
      },
    }),
    ProfileModule,
  ],
})
export class AppModule {}
