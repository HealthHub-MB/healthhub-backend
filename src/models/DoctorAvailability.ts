import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Doctor } from './Doctor';
import { weekDay } from '../interfaces/doctor_availability.interface';
import { DoctorSlot } from './DoctorSlots';

@Entity('doctors_availability')
export class DoctorAvailability {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'uuid', unique: true, default: () => 'gen_random_uuid()' })
  uuid: string;

  @ManyToOne(() => Doctor, (doctor) => doctor.availabilities)
  @JoinColumn({ name: 'doctor_id' })
  doctorId: Doctor;

  @Column({ type: 'enum', enum: weekDay })
  weekDay: string;

  @Column({ name: 'start_time', type: 'time' })
  startTime: string;

  @Column({ name: 'end_time', type: 'time' })
  endTime: string;

  @OneToMany(()=> DoctorSlot, slot=>slot.availabilityId)
  slots: DoctorSlot[];
}
