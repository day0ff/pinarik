import {PrimaryGeneratedColumn, Column} from 'typeorm';

export abstract class AvatarBase {
    @PrimaryGeneratedColumn({type: 'smallint'})
    id: number;

    @Column({type: 'text', unique: true})
    name: string;
}
