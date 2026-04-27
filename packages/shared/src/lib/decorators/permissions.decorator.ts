import { SetMetadata } from '@nestjs/common';
import { PERMISSIONS, PermissionType } from '../../domain/permissions';

export const Permissions = (...permissions: PermissionType[]) => {
    permissions.forEach(p => {
        if (!Object.values(PERMISSIONS).includes(p)) {
            throw new Error(`Invalid permission: ${p}`);
        }
    });
    return SetMetadata('permissions', permissions);
};