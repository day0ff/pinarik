import {Entity, ManyToMany, JoinTable, OneToMany,} from 'typeorm';
import {Role} from '../../roles';
import {RefreshToken} from "../../refresh-token";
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
}