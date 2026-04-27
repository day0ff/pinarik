import {Expose, Transform} from "class-transformer";
import {RoleType} from "../../../domain/roles";
import {PermissionType} from "../../../domain/permissions";
import {UserType} from "../../meta";

export class UserMetaDto implements UserType {
    @Expose()
    id: string;

    @Expose()
    lastName: string | null = null;

    @Expose()
    @Transform(({ obj }) => obj.roles.map((role: {name: RoleType}) => role.name))
    role: Array<RoleType>;

    @Expose()
    @Transform(({ obj }) => obj.roles.flatMap((role: {permissions: Array<{name: string}>}) => role.permissions.map(({name}) => name)))
    permissions: Array<PermissionType>;
}