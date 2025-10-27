import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToOne, RelationId } from 'typeorm';
import { CommonBaseEntity } from './base-common.entity';
import { UsersEntity } from './users.entity';
import { SubjectEntity } from './subject.entity';
import { ClassEntity } from './class.entity';
import { Expose } from 'class-transformer';

export enum TeachersTypeEnum{
  TEACHER = "TEACHER",
  DUTY_TEACHER = "DUTY_TEACHER"
}

@Entity('teacher_subject')
export class TeacherEntity extends CommonBaseEntity {
  @PrimaryGeneratedColumn()
  public id!: string;

  @Column({type: 'enum', enum: TeachersTypeEnum})
  @Expose({ name: 'teachers_type'})
  teachersType: TeachersTypeEnum

  @Column()
  public name!: string;

  @Column({nullable:true})
  userId:number

  @Column({nullable:true})
  subjectId:number

  @RelationId((teacher: TeacherEntity) => teacher.classEntity)
  @Expose({ name: 'class_id' })
  classId: number;

  @OneToOne(()=>ClassEntity,(classEntity)=>classEntity.homeroomTeacher,{nullable:true})
  classEntity: ClassEntity;

  // Relations
  @OneToOne(() => UsersEntity, (user)=>user.teacher)
  user!: UsersEntity;

  @ManyToOne(() => SubjectEntity)
  @JoinColumn({ name: 'subject_id' })
  subject!: SubjectEntity;
}
