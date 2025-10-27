import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { CommonBaseEntity } from './base-common.entity';
import { ClassEntity } from './class.entity';
import { UsersEntity } from './users.entity';

@Entity('pencatat_account')
export class PencatatAccountEntity extends CommonBaseEntity {
  @PrimaryGeneratedColumn()
  id!: string;

  @Column({ name: 'class_id' })
  classId!: string;

  @Column({ name: 'user_id' })
  userId!: string;

  // Relations
  @ManyToOne(() => ClassEntity)
  @JoinColumn({ name: 'class_id' })
  class!: ClassEntity;

  @ManyToOne(() => UsersEntity)
  @JoinColumn({ name: 'user_id' })
  user!: UsersEntity;
}
