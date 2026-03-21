import { Entity } from 'typeorm';
import { PermissionBase } from '@pinarik/database/permissions';

@Entity('permissions')
export class Permission extends PermissionBase {
}
