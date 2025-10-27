import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { CommonBaseEntity } from './base-common.entity';
import { StudentEntity } from './student.entity';
import { ClassScheduleEntity } from './class-schedule.entity';
import { UsersEntity } from './users.entity';

export enum AttendanceStatus {
  PRESENT = 'PRESENT',
  ABSENT = 'ABSENT',
  LATE = 'LATE',
  PERMISSION = 'PERMISSION',
}

@Entity('attendance')
export class AttendanceEntity extends CommonBaseEntity {
  @PrimaryGeneratedColumn()
  id!: string;

  @Column({ name: 'student_id' })
  studentId!: string;

  @Column({ name: 'class_schedule_id' })
  classScheduleId!: string;

  @Column({
    type: 'enum',
    enum: AttendanceStatus,
  })
  status!: AttendanceStatus;

  @Column({ name: 'recorded_by' })
  recordedById!: string;

  // Relations
  @ManyToOne(() => StudentEntity)
  @JoinColumn({ name: 'student_id' })
  student!: StudentEntity;

  @ManyToOne(() => ClassScheduleEntity)
  @JoinColumn({ name: 'class_schedule_id' })
  classSchedule!: ClassScheduleEntity;

  @ManyToOne(() => UsersEntity)
  @JoinColumn({ name: 'recorded_by' })
  recordedBy!: UsersEntity;
}
