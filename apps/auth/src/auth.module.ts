import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { DatabaseModule } from '@pinarik/database';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { CronJobModule } from './cron/cron.module';
import { User } from './users/entities/user.entity';
import { RefreshToken } from './tokens/entities/refresh-token.entity';
import { Role } from './roles/entities/role.entity';
import { Permission } from './roles/entities/permission.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DatabaseModule.forRootAsync(),
    DatabaseModule.forFeature([User, RefreshToken, Role, Permission]),
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
        signOptions: { expiresIn: '15m' },
      }),
    }),
    CronJobModule,
  ],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
