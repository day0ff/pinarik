import {
  Entity,
  JoinTable,
  ManyToMany,
} from 'typeorm';
import { RoleBase } from '@pinarik/database/roles';
import { Permission } from './permission.entity';
import { User } from './user.entity';

@Entity('roles')
export class Role extends RoleBase {
  @ManyToMany(() => Permission, { eager: true })
  @JoinTable({
    name: 'role_permissions',
    joinColumn: {
      name: 'role_id',
      referencedColumnName: 'id',
    },
    inverseJoinColumn: {
      name: 'permission_id',
      referencedColumnName: 'id',
    },
  })
  permissions: Permission[];

  @ManyToMany(() => User, (user) => user.roles)
  users: User[];
}