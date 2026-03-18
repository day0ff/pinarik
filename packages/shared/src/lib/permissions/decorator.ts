import { SetMetadata } from '@nestjs/common';
import { PERMISSIONS } from './constants';
import {PermissionType} from "./types";

export const Permissions = (...permissions: PermissionType[]) => {
    permissions.forEach(p => {
        if (!Object.values(PERMISSIONS).includes(p)) {
            throw new Error(`Invalid permission: ${p}`);
        }
    });
    return SetMetadata('permissions', permissions);
};