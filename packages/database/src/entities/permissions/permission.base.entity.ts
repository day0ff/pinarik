import {PrimaryGeneratedColumn, Column} from 'typeorm';

export abstract class PermissionBase {
    @PrimaryGeneratedColumn({type: 'smallint'})
    id: string;

    @Column({type: 'text', unique: true})
    name: string;
}
