import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { RcpModule } from '@pinarik/shared/lib/rcp';
import { JwtRbacGuard } from '../guards';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

@Module({
  imports: [
    RcpModule.registerAsync('AUTH_SERVICE', {
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        port: config.get<number>('AUTH_PORT', 3001),
      }),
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
