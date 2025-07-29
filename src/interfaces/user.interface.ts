export enum UserRole {
  DOCTOR = 'doctor',
  PATIENT = 'patient'
}

export interface IUser {
  id?: number;
  uuid?:string;
  fullName: string;
  email: string;
  password: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}