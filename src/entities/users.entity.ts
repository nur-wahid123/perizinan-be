import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { CommonBaseEntity } from './base-common.entity';
import { ClassEntity } from './class.entity';
import { TeacherEntity } from './teacher-subject.entity';
import { AdminEntity } from './admin.entity';

export enum UserRole {
  ADMIN = 'ADMIN',
  TEACHER = 'TEACHER',
  STUDENT = 'STUDENT',
}

@Entity('users')
export class UsersEntity extends CommonBaseEntity {
  @PrimaryGeneratedColumn()
  id!: string;

  @Column({ unique: true })
  username!: string;

  @Column()
  password!: string;

  @Column({
    type: 'enum',
    enum: UserRole,
  })
  role!: UserRole;

  @OneToOne(() => ClassEntity, (classEntity) => classEntity.user, {
    nullable: true,
  })
  @JoinColumn()
  classEntity: ClassEntity;

  @OneToOne(() => TeacherEntity, (teacher) => teacher.user, { nullable: true })
  @JoinColumn()
  teacher: TeacherEntity;

  @OneToOne(() => AdminEntity, (admin) => admin.user, { nullable: true })
  @JoinColumn()
  admin: AdminEntity;
}
