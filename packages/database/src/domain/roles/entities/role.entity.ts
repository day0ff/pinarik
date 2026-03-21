import {
  Entity,
  JoinTable,
  ManyToMany,
} from 'typeorm';
import { Permission } from '../../permissions';
import { User } from '../../users';
import {RoleBase} from "./role.base.entity";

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

  @ManyToMany(() => User, (user) => user.roles, { onDelete: 'CASCADE' })
  users: User[];
}