import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { CommonBaseEntity } from './base-common.entity';

export enum DayOfWeek {
  MON = 'MON',
  TUE = 'TUE',
  WED = 'WED',
  THU = 'THU',
  FRI = 'FRI',
  SAT = 'SAT',
}

@Entity('schedule_slot')
export class ScheduleSlotEntity extends CommonBaseEntity {
  @PrimaryGeneratedColumn()
  id!: string;

  @Column({
    type: 'enum',
    enum: DayOfWeek,
    name: 'day_of_week',
  })
  dayOfWeek!: DayOfWeek;

  @Column({ name: 'slot_number' })
  slotNumber!: number;

  @Column({ name: 'start_time', type: 'time' })
  startTime!: string;

  @Column({ name: 'end_time', type: 'time' })
  endTime!: string;
}
