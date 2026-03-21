import { Entity, ManyToMany, JoinTable, } from 'typeorm';
import { UserBase } from '@pinarik/database/users';
import { Role } from 'src/auth/entities/role.entity';

@Entity('users')
export class User extends UserBase {
  @ManyToMany(() => Role, (role) => role.users, { eager: true })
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
}
