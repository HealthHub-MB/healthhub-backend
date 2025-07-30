import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { Patient } from './Patient';

@Entity('health_records')
export class HealthRecord {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'uuid', unique: true, default: () => 'gen_random_uuid()' })
  uuid: string;

  @ManyToOne(() => Patient, (patient) => patient.healthRecords)
  @JoinColumn({ name: 'patient_id' })
  patient: Patient;

  @Column({ name: 'file_path', type: 'text' })
  filePath: string;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ name: 'file_type', type: 'varchar', length: 50 })
  fileType: string;

  @CreateDateColumn({ name: 'uploaded_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  uploadedAt: Date;
}
