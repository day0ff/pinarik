import {RoleType} from "../../domain/roles";
import {PermissionType} from "../../domain/permissions";

export type UserType = {
    id: string;
    roles?: Array<RoleType>;
    permissions?: Array<PermissionType>;
};

export type MetaData = {
    id: string;
    correlationId: string;
    source: string;
    event: string;
    timestamp: number;
    user?: UserType;
    idempotencyKey?: string;
    headers?: Record<string, string>;
}