import {Entity, ManyToMany} from 'typeorm';
import {Role} from "../../roles";
import {PermissionBase} from "./permission.base.entity";

@Entity('permissions')
export class Permission extends PermissionBase {
    @ManyToMany(() => Role, (role) => role.permissions, { onDelete: 'CASCADE' })
    roles: Role[];
}
