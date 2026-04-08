import {Entity, ManyToMany, JoinTable, OneToMany, OneToOne,} from 'typeorm';
import {Role} from '../roles';
import {RefreshToken} from "../refresh-token";
import {Profile} from "../profile";
import {UserBase} from './user.base.entity';

@Entity('users')
export class User extends UserBase {
    @ManyToMany(() => Role, (role) => role.users, {eager: true})
    @JoinTable({
        name: 'user_roles',
        joinColumn: {
            name: 'user_id',
            referencedColumnName: 'id',
        },
        inverseJoinColumn: {
            name: 'role_id',
            referencedColumnName: 'id',
        },
    })
    roles: Role[];

    @OneToMany(() => RefreshToken, (refreshToken) => refreshToken.user, {eager: true})
    refreshToken: RefreshToken[];

    @OneToOne(() => Profile, (profile) => profile.user, {eager: true})
    profile: Profile;
}