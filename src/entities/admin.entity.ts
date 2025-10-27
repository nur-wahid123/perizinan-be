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
  
  @Entity('admins')
  export class AdminEntity extends CommonBaseEntity {
    @PrimaryGeneratedColumn()
    id!: string;
  
    @Column()
    name!: string;
    
    @OneToOne(() => UsersEntity)
    user!: UsersEntity;
  }
  