import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from '@pinarik/database';
import { RabbitConfigModule } from '@pinarik/shared/rmq';
import { ProfileModule } from './profile';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DatabaseModule.forRootAsync(),
    RabbitConfigModule,
    ProfileModule,
  ],
})
export class AppModule {}
