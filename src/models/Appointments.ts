import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Patient } from "./Patient";
import { Doctor } from "./Doctor";
import { DoctorSlot } from "./DoctorSlots";
import { status, type } from "../interfaces/appointments.interface";

@Entity("appointments")
export class Appointments {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "uuid", unique: true, default: () => "gen_random_uuid()" })
  uuid: string;

  @ManyToOne(() => Patient,(patient) => patient.appointments)
  @JoinColumn({ name: "patient_id" })
  patientId: Patient;

  @ManyToOne(() => Doctor)
  @JoinColumn({ name: "doctor_id" })
  doctorId: Doctor;

  @ManyToOne(() => DoctorSlot)
  @JoinColumn({ name: "slot_id" })
  slotId: DoctorSlot;

  @Column({type: 'enum', enum: status, default: status.PENDING, nullable: false})
  status: status;

  @Column({type:'enum', enum: type})
  type: type;//consultation or follow-up

  @Column({type: 'date'})
  appointmentDate: string;

  @CreateDateColumn({name: 'created_at'})
  createdAt: Date;
}
