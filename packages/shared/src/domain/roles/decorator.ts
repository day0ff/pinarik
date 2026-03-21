import { SetMetadata } from '@nestjs/common';
import { ROLES } from './constants';
import {RoleType} from "./types";

export const Roles = (...roles: RoleType[]) => {
    roles.forEach(role => {
        if (!Object.values(ROLES).includes(role)) {
            throw new Error(`Invalid role: ${role}`);
        }
    });
    return SetMetadata('roles', roles);
};