import {Entity, OneToOne} from 'typeorm';
import {Profile} from "../profile";
import {AvatarBase} from "./avatar.base.entity";

@Entity('avatar')
export class Avatar extends AvatarBase {
    @OneToOne(() => Profile, (profile) => profile.avatar)
    profile: Profile;
}
