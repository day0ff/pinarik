import { Module } from '@nestjs/common';
import { ProfileController } from './profile.controller';
import { ProfileService } from './profile.service';
import { RcpModule } from '@pinarik/shared/lib/rcp';
import { ConfigService } from '@nestjs/config';

@Module({
  imports: [
    RcpModule.registerAsync('PROFILE_SERVICE', {
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        port: config.get<number>('PROFILE_PORT', 3002),
      }),
    }),
  ],
  controllers: [ProfileController],
  providers: [ProfileService],
})
export class ProfileModule {}
