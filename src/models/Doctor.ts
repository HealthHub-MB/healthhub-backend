import {
  Column,
  Entity,
  JoinColumn,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { User } from "./User";
import { DoctorAvailability } from "./DoctorAvailability";
import { DoctorSlot } from "./DoctorSlots";
import { Appointments } from "./Appointments";

@Entity("doctors")
export class Doctor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "uuid", unique: true, default: () => "gen_random_uuid()" })
  uuid: string;

  @OneToOne(() => User) //mapping
  @JoinColumn({ name: "user_id" }) //this will create the fk column directly
  userId: User;

  @Column({ type: "varchar", length: 100 })
  specialization: string;

  @Column({ type: "varchar", length: 10 })
  gender: string;

  @Column({ type: "text" })
  officeAddress: string;

  @Column({ type: "varchar", length: 15 })
  phoneNumber: string;

  @Column({ type: "text" })
  bio: string;

  @OneToMany(() => DoctorAvailability, (availability) => availability.doctorId)
  availabilities: DoctorAvailability[];

  @OneToMany(()=> DoctorSlot, (slots)=>slots.doctorId)
  slots: DoctorSlot[];

  @OneToMany(() => Appointments, (appointment) => appointment.doctorId)
  appointments: Appointments[];
}
