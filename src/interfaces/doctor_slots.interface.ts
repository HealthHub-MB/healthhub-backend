export interface IDoctorSlot {
  id?: number;
  uuid?: string;
  doctorId: number;
  slotDate: string;   
  slotTime: string;   
  isBooked?: boolean; 
}