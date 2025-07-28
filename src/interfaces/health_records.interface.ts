export interface IHealthRecord {
  id?: number; 
  uuid?: string; 
  patientId: number;
  filePath: string;
  description: string;
  fileType: string;
  uploadedAt?: Date; 
}