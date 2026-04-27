import {
  MiddlewareConsumer,
  Module,
  NestModule,
} from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from '@pinarik/database';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ProfileModule } from './profile/profile.module';
import { XRequestIdMiddleware } from './middleware';
import { LoggerModule } from './logger';
import { AllRpcExceptionsFilter } from './filters';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DatabaseModule.forRootAsync(),
    LoggerModule,
    AuthModule,
    UsersModule,
    ProfileModule,
  ],
  providers: [
    {
      provide: APP_FILTER,
      useClass: AllRpcExceptionsFilter,
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(XRequestIdMiddleware).forRoutes('*');
  }
}
