import {Entity, OneToMany} from 'typeorm';
import {Profile} from "../profile";
import {AvatarBase} from "./avatar.base.entity";

@Entity('avatar')
export class Avatar extends AvatarBase {
    @OneToMany(() => Profile, (profile) => profile.avatar)
    profile: Profile;
}
