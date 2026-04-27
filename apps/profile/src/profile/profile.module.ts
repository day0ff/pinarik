import { Module } from '@nestjs/common';
import { DatabaseModule } from '@pinarik/database';
import { ProfileController } from './profile.controller';
import { ProfileService } from './profile.service';
import { Avatar } from './entities/avatar.entity';
import { Profile } from './entities/profile.entity';

@Module({
  imports: [DatabaseModule.forFeature([Avatar, Profile])],
  controllers: [ProfileController],
  providers: [ProfileController, ProfileService],
})
export class ProfileModule {}
