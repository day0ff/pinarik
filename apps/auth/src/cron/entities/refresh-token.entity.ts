import { Entity } from 'typeorm';
import { RefreshTokenBase } from '@pinarik/database/refresh-token';

@Entity('refresh_tokens')
export class RefreshToken extends RefreshTokenBase {}
