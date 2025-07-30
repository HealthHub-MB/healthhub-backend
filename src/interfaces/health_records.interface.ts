export interface IHealthRecord {
  id?: number; 
  uuid?: string; 
  patientId: number;
  filePath: string;
  title: string;
  fileType: string;
  uploadedAt?: Date; 
}