import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { CommonBaseEntity } from './base-common.entity';
import { UsersEntity } from './users.entity';
import { ClassEntity } from './class.entity';

@Entity('student')
export class StudentEntity extends CommonBaseEntity {
  @PrimaryGeneratedColumn()
  id!: string;

  @Column({ name: 'user_id' })
  userId!: string;

  @Column({ name: 'class_id' })
  classId!: string;

  @Column()
  nis!: string;

  // Relations
  @ManyToOne(() => UsersEntity)
  @JoinColumn({ name: 'user_id' })
  user!: UsersEntity;

  @ManyToOne(() => ClassEntity)
  @JoinColumn({ name: 'class_id' })
  class!: ClassEntity;
}
