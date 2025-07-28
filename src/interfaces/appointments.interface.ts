export enum status {
  PENDING = "pending",
  ACCEPTED = "accepted",
  DECLINED = "declined",
  CANCELLED = "cancelled",
  COMPLETED = "completed",
}

export enum type {
  CONSULTATION = "consultation",
  FOLLOWUP = "follow-up",
}

export interface IAppointments {
  id?: number;
  uuid?: string;
  patientId: string;
  doctorId: string;
  slotId: string;
  status?: status;
  type: type;
  createdAt?: Date;
}
