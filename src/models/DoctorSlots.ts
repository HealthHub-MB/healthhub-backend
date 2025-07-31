import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from "typeorm";
import { Doctor } from "./Doctor";
import { Appointments } from "./Appointments";
import { DoctorAvailability } from "./DoctorAvailability";
import { weekDay } from "../interfaces/doctor_availability.interface";

@Entity("doctor_slots")
export class DoctorSlot {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "uuid", unique: true, default: () => "gen_random_uuid()" })
  uuid: string;

  @ManyToOne(() => Doctor, (doctor) => doctor.slots)
  @JoinColumn({ name: "doctor_id" })
  doctorId: Doctor;

  @Column({ type: "enum", enum: weekDay })
  weekDay: string;

  @Column({ type: "time" })
  startTime: string;

  @Column({ type: "time" })
  endTime: string;

  @Column({ name: "is_booked", type: "boolean", default: false })
  isBooked: boolean;

  @ManyToOne(() => DoctorAvailability, (availability) => availability.slots)
  @JoinColumn({ name: "availability_id" })
  availabilityId: DoctorAvailability;

  @OneToMany(() => Appointments, (appointment) => appointment.slotId)
  appointments: Appointments[];
}
