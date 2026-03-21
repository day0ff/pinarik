import { Entity, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../../users';
import {RefreshTokenBase} from "./refresh-token.base.entity";

@Entity('refresh_tokens')
export class RefreshToken extends RefreshTokenBase{
  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;
}
