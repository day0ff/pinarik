import { Entity, JoinColumn, OneToOne } from 'typeorm';
import { ProfileBase } from '@pinarik/database/profile';
import { Avatar } from './avatar.entity';

@Entity('profile')
export class Profile extends ProfileBase {
  @OneToOne(() => Avatar, (avatar) => avatar.profile, { eager: true })
  @JoinColumn({ name: 'avatar_id' })
  avatar: Avatar;
}
