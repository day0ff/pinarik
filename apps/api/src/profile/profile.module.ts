import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { context, propagation } from '@opentelemetry/api';
import { storage } from 'nestjs-pino/storage';
import { RpcModule } from '@pinarik/shared/lib/rpc';
import { ProfileController } from './profile.controller';
import { ProfileService } from './profile.service';

@Module({
  imports: [
    RpcModule.registerAsync('PROFILE_SERVICE', {
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        port: config.get<number>('PROFILE_PORT', 3002),
      }),
      senderOptions: {
        enrichers: {
          enrichHeaders: (headers) => {
            propagation.inject(context.active(), headers);
          },
          getCorrelationId: () => {
            const store = storage.getStore();
            const bindings = store?.logger?.bindings();
            return bindings?.correlationId || bindings?.req?.id;
          },
        },
      },
    }),
  ],
  controllers: [ProfileController],
  providers: [ProfileService],
})
export class ProfileModule {}
