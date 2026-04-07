import {Column, PrimaryColumn} from 'typeorm';

export abstract class RefreshTokenBase {
    @PrimaryColumn({
        type: 'uuid',
        default: () => 'uuidv7()',
    })
    id: string;

    @Column({type: 'text'})
    tokenHash: string;

    @Column({type: 'jsonb', nullable: true})
    deviceInfo: any;

    @Column({type: 'text', nullable: true})
    ipAddress: string;

    @Column({type: 'timestamptz'})
    expiresAt: Date;

    @Column({type: 'timestamptz', default: () => 'now()'})
    createdAt: Date;

    @Column({type: 'timestamptz', nullable: true})
    revokedAt: Date | null;

    @Column({type: 'uuid'})
    userId: string;
}
