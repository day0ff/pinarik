import {AvatarType} from "lib/avatar";

export type ProfileType = {
    firstName: string | null;
    lastName: string | null;
    avatar: AvatarType;
}

export type ProfileCreateRequestContract = {
    userId: string,
};

export type ProfileCreateResponseContract = ProfileType;