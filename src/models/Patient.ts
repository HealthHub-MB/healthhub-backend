import {
  Column,
  Entity,
  JoinColumn,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { User } from "./User";
import { MedicalHistory } from "./MedicalHistory";
import { HealthRecord } from "./HealthRecords";
import { Appointments } from "./Appointments";

@Entity("patients")
export class Patient {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "uuid", unique: true, default: () => "gen_random_uuid()" })
  uuid: string;

  @OneToOne(() => User)
  @JoinColumn({ name: "user_id" })
  userId: User;

  @Column({ type: "int" })
  age: number;

  @Column({ type: "varchar", length: 10 })
  gender: string;

  @Column({ type: "varchar", length: 15, name: "contact_number" })
  contactNumber: string;

  @OneToMany(() => MedicalHistory, (history) => history.patientId)
  medicalHistories: MedicalHistory[];

  @OneToMany(() => HealthRecord, (record) => record.patientId)
  healthRecords: HealthRecord[];

  @OneToMany(() => Appointments, (appointment) => appointment.patientId)
  appointments: Appointments[];
}
