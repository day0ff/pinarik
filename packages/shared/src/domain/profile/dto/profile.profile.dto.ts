import {Expose, Transform} from "class-transformer";
import {AvatarType} from "../../avatar";
import {ProfileCreateResponseContract} from "../types";

export class ProfileDto implements ProfileCreateResponseContract {
    @Expose()
    firstName: string | null = null;

    @Expose()
    lastName: string | null = null;

    @Expose()
    @Transform(({ obj }) => obj.avatar.name)
    avatar: AvatarType;
}