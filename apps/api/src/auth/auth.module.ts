import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { context, propagation } from '@opentelemetry/api';
import { storage } from 'nestjs-pino/storage';
import { RpcModule } from '@pinarik/shared/lib/rpc';
import { JwtRbacGuard } from '../guards';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

@Module({
  imports: [
    RpcModule.registerAsync('AUTH_SERVICE', {
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        port: config.get<number>('AUTH_PORT', 3001),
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
    ConfigModule,
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get('JWT_SECRET'),
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtRbacGuard],
  exports: [JwtRbacGuard, JwtModule],
})
export class AuthModule {}
