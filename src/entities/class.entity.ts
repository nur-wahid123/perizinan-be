import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToOne,
} from 'typeorm';
import { CommonBaseEntity } from './base-common.entity';
import { UsersEntity } from './users.entity';
import { Expose } from 'class-transformer';
import { TeacherEntity } from './teacher-subject.entity';

@Entity('class')
export class ClassEntity extends CommonBaseEntity {
  @PrimaryGeneratedColumn()
  id!: string;

  @Column()
  name!: string;

  @Column({ name: 'homeroom_teacher_id', nullable: true })
  @Expose({ name: 'homeroom_teacher_id' })
  homeroomTeacherId: number;
  
  @OneToOne(() => TeacherEntity, { eager: false })
  @JoinColumn({ name: 'homeroom_teacher_id' })
  @Expose({ name: 'homeroom_teacher' })
  homeroomTeacher?: TeacherEntity;  

  @OneToOne(() => UsersEntity)
  user!: UsersEntity;
}
