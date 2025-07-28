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

@Entity("doctor_slots")
export class DoctorSlot {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "uuid", unique: true, default: () => "gen_random_uuid()" })
  uuid: string;

  @ManyToOne(() => Doctor)
  @JoinColumn({ name: "doctor_id" })
  doctorId: Doctor;

  @Column({ name: "slot_date", type: "date" })
  slotDate: string;

  @Column({ name: "slot_time", type: "time" })
  slotTime: string;

  @Column({ name: "is_booked", type: "boolean", default: false })
  isBooked: boolean;

  @OneToMany(() => Appointments, (appointment) => appointment.slotId)
  appointments: Appointments[];
}
