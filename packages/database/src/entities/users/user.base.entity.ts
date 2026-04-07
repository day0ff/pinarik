import {
    Column,
    CreateDateColumn,
    DeleteDateColumn,
    Index,
    PrimaryColumn,
} from 'typeorm';

export abstract class UserBase {
    @PrimaryColumn({type: 'uuid', default: () => 'uuidv7()',})
    id: string;

    @Column({type: 'text', unique: true, nullable: true})
    email: string | null;

    @Column({type: 'text', nullable: true})
    password: string | null;

    @CreateDateColumn({type: 'timestamptz', name: 'created_at'})
    createdAt: Date;

    @CreateDateColumn({type: 'timestamptz', name: 'last_login_at', nullable: true,})
    lastLoginAt: Date | null;

    @Index('idx_users_deleted_at')
    @DeleteDateColumn({type: 'timestamptz', name: 'deleted_at', nullable: true})
    deletedAt: Date | null;
}
