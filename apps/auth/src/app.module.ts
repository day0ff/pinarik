import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from '@pinarik/database';
import { AuthModule } from './auth';
import { CronJobModule } from './cron';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DatabaseModule.forRootAsync(),
    AuthModule,
    CronJobModule,
  ],
})
export class AppModule {}
