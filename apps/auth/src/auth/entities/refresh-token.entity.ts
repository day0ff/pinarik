import { Entity, ManyToOne, JoinColumn } from 'typeorm';
import { RefreshTokenBase } from '@pinarik/database/refresh-token';
import { User } from 'src/auth/entities/user.entity';

@Entity('refresh_tokens')
export class RefreshToken extends RefreshTokenBase {
  @ManyToOne(() => User)
  @JoinColumn()
  user: User;
}
