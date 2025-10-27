import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { CommonBaseEntity } from './base-common.entity';
import { ClassEntity } from './class.entity';
import { UsersEntity } from './users.entity';
import { SubjectEntity } from './subject.entity';
import { ScheduleSlotEntity } from './schedule-slot.entity';

@Entity('class_schedule')
export class ClassScheduleEntity extends CommonBaseEntity {
  @PrimaryGeneratedColumn()
  id!: string;

  @Column({ name: 'class_id' })
  classId!: string;

  @Column({ name: 'teacher_id' })
  teacherId!: string;

  @Column({ name: 'subject_id' })
  subjectId!: string;

  @Column({ name: 'schedule_slot_id' })
  scheduleSlotId!: string;

  @Column({ nullable: true })
  room?: string;

  // Relations
  @ManyToOne(() => ClassEntity)
  @JoinColumn({ name: 'class_id' })
  class!: ClassEntity;

  @ManyToOne(() => UsersEntity)
  @JoinColumn({ name: 'teacher_id' })
  teacher!: UsersEntity;

  @ManyToOne(() => SubjectEntity)
  @JoinColumn({ name: 'subject_id' })
  subject!: SubjectEntity;

  @ManyToOne(() => ScheduleSlotEntity)
  @JoinColumn({ name: 'schedule_slot_id' })
  scheduleSlot!: ScheduleSlotEntity;
}