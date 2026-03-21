import { Entity } from 'typeorm';
import { UserBase } from '@pinarik/database/users';

@Entity('users')
export class User extends UserBase {}
