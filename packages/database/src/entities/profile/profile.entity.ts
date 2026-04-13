import {Entity, JoinColumn, OneToOne, ManyToOne} from 'typeorm';
import {Avatar} from "../avatar";
import {User} from "../users";
import {ProfileBase} from "./profile.base.entity";

@Entity('profile')
export class Profile extends ProfileBase {
    @OneToOne(() => User, (user) => user.profile, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'user_id' })
    user: User;

    @ManyToOne(() => Avatar, (avatar) => avatar.profile, {eager: true})
    @JoinColumn({ name: 'avatar_id' })
    avatar: Avatar;
}
