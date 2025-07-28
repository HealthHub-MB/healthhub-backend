export interface MedicationEntry{
    medication: string;
    dosage: string;
    frequency: string;
    reason: string;
}

export interface IMedicaHistory {
    id?: number;
    uuid?: string;
    patientId: number;
    condition: string;
    allergies: string;
    medications: MedicationEntry[];
}