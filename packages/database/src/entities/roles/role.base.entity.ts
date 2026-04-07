import {
  Column,
  PrimaryGeneratedColumn,
} from 'typeorm';

export abstract class RoleBase {
  @PrimaryGeneratedColumn({ type: 'smallint' })
  id: string;

  @Column({ type: 'text', unique: true })
  name: string;
}