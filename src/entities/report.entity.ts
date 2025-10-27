import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { CommonBaseEntity } from './base-common.entity';
import { UsersEntity } from './users.entity';
import { ClassEntity } from './class.entity';
import { SubjectEntity } from './subject.entity';
import { ScheduleSlotEntity } from './schedule-slot.entity';

export enum ReportType {
  ABSENT = 'ABSENT',
  EMPTY_CLASS = 'EMPTY_CLASS',
  SUBSTITUTION = 'SUBSTITUTION',
  OTHER = 'OTHER',
}

@Entity('report')
export class ReportEntity extends CommonBaseEntity {
  @PrimaryGeneratedColumn()
  id!: string;

  @Column({ name: 'reporter_id' })
  reporterId!: string;

  @Column({ name: 'class_id' })
  classId!: string;

  @Column({ name: 'subject_id' })
  subjectId!: string;

  @Column({ name: 'teacher_id', nullable: true })
  teacherId?: string;

  @Column({ name: 'schedule_slot_id' })
  scheduleSlotId!: string;

  @Column({
    type: 'enum',
    enum: ReportType,
    name: 'report_type',
  })
  reportType!: ReportType;

  @Column({ type: 'text', nullable: true })
  description?: string;

  // Relations
  @ManyToOne(() => UsersEntity)
  @JoinColumn({ name: 'reporter_id' })
  reporter!: UsersEntity;

  @ManyToOne(() => ClassEntity)
  @JoinColumn({ name: 'class_id' })
  class!: ClassEntity;

  @ManyToOne(() => SubjectEntity)
  @JoinColumn({ name: 'subject_id' })
  subject!: SubjectEntity;

  @ManyToOne(() => UsersEntity)
  @JoinColumn({ name: 'teacher_id' })
  teacher?: UsersEntity;

  @ManyToOne(() => ScheduleSlotEntity)
  @JoinColumn({ name: 'schedule_slot_id' })
  scheduleSlot!: ScheduleSlotEntity;
}
