import { IsEnum } from "class-validator";

export enum AppointmentStatus {
  ACCEPTED = "accepted",
  DECLINED = "declined",
}

export class UpdateAppointmentStatusDto {
  @IsEnum(AppointmentStatus)
  status: AppointmentStatus;
}
