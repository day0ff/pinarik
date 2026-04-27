import {
    Injectable,
    CanActivate,
    ExecutionContext
} from '@nestjs/common';
import {Reflector} from '@nestjs/core';
import {RoleType} from "../../domain/roles";
import {ALLOW_SELF_KEY} from '../decorators';
import {ForbiddenError, UnauthorizedError} from "./rmq.errors";
import {RmqMessage} from "./types";

@Injectable()
export class RmqRbacGuard implements CanActivate {
    constructor(
        private reflector: Reflector,
    ) {}

    canActivate(context: ExecutionContext): boolean {
        const msg = context.switchToRpc().getData() as RmqMessage;
        const {meta, ...payload} = msg;

        if (!meta?.user) throw new UnauthorizedError();

        const allowSelfKey = this.reflector.get<string>(
            ALLOW_SELF_KEY,
            context.getHandler(),
        );

        if (
            allowSelfKey &&
            payload?.[allowSelfKey] === meta?.user?.id
        ) {
            return true;
        }

        const requiredRoles = this.reflector.get<string[]>(
            'roles',
            context.getHandler(),
        );

        if (
            requiredRoles?.length &&
            !meta?.user?.roles?.some((role: RoleType) => requiredRoles.includes(role))
        ) {
            throw new ForbiddenError('Forbidden: insufficient roles');
        }

        const requiredPermissions = this.reflector.get<string[]>(
            'permissions',
            context.getHandler(),
        );

        if (
            requiredPermissions?.length &&
            !requiredPermissions.every((permission) =>
                meta.user.permissions?.includes(permission)
            )
        ) {
            throw new ForbiddenError('Forbidden: insufficient permissions');
        }

        return true;
    }
}
