import { Entity, OneToOne } from 'typeorm';
import { AvatarBase } from '@pinarik/database/avatar';
import { Profile } from './profile.entity';

@Entity('avatar')
export class Avatar extends AvatarBase {
  @OneToOne(() => Profile, (profile) => profile.avatar)
  profile: Profile;
}
