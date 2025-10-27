import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { CommonBaseEntity } from './base-common.entity';

@Entity('subject')
export class SubjectEntity extends CommonBaseEntity {
  @PrimaryGeneratedColumn()
  id!: string;

  @Column()
  name!: string;

  @Column({ nullable: true })
  code?: string;
}
