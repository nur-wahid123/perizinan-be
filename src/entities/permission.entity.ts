import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { CommonBaseEntity } from './base-common.entity';
import { StudentEntity } from './student.entity';
import { UsersEntity } from './users.entity';

export enum PermissionType {
  OFFICIAL = 'OFFICIAL',
  UNOFFICIAL = 'UNOFFICIAL',
}

export enum PermissionStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

@Entity('permission')
export class PermissionEntity extends CommonBaseEntity {
  @PrimaryGeneratedColumn()
  id!: string;

  @Column({ name: 'student_id' })
  studentId!: string;

  @Column({
    type: 'enum',
    enum: PermissionType,
  })
  type!: PermissionType;

  @Column({ type: 'text' })
  reason!: string;

  @Column({ name: 'document_url', nullable: true })
  documentUrl?: string;

  @Column({ name: 'start_date', type: 'date' })
  startDate!: string;

  @Column({ name: 'end_date', type: 'date' })
  endDate!: string;

  @Column({
    type: 'enum',
    enum: PermissionStatus,
  })
  status!: PermissionStatus;

  @Column({ name: 'reviewed_by', nullable: true })
  reviewedById?: string;

  // Relations
  @ManyToOne(() => StudentEntity)
  @JoinColumn({ name: 'student_id' })
  student!: StudentEntity;

  @ManyToOne(() => UsersEntity)
  @JoinColumn({ name: 'reviewed_by' })
  reviewedBy?: UsersEntity;
}
