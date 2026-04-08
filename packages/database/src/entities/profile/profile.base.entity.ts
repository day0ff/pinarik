import {
    Column,
    PrimaryGeneratedColumn,
} from 'typeorm';

export abstract class ProfileBase {
    @PrimaryGeneratedColumn({type: 'smallint'})
    id: number;

    @Column({type: 'text', nullable: true})
    firstName: string | null;

    @Column({type: 'text', nullable: true})
    lastName: string | null;

    @Column({ type: 'uuid', unique: true })
    userId: string;

    @Column({ type: 'smallint' })
    avatarId: number;
}