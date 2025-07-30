import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Patient } from "./Patient";

@Entity('medical_histories')
export class MedicalHistory{
    @PrimaryGeneratedColumn()
    id: number;

    @Column({type: 'uuid', unique: true, default: ()=> 'gen_random_uuid()'})
    uuid: string;

    @ManyToOne(()=> Patient, (patient)=> patient.medicalHistories,{
        onDelete: 'CASCADE'
    })
    @JoinColumn({name: 'patient_id'})
    patientId: Patient;

    @Column({type: 'text'})
    condition: string;

    @Column({type: 'text'})
    allergies: string;

    @Column({type: 'jsonb'})
    medications: {medication: string; dosage: string; frequency: string; reason: string }[];

    @CreateDateColumn({name: 'created_at'})
    createdAt: Date;
}