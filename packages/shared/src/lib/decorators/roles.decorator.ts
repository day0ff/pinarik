import {SetMetadata} from '@nestjs/common';
import {ROLES, RoleType} from "../../domain/roles";

export const Roles = (...roles: RoleType[]) => {
    roles.forEach(role => {
        if (!Object.values(ROLES).includes(role)) {
            throw new Error(`Invalid role: ${role}`);
        }
    });
    return SetMetadata('roles', roles);
};