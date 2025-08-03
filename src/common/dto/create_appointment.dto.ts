import { IsDateString, IsNumber } from "class-validator";

export class CreateAppointmentDto{
    @IsDateString()
    appointmentDate: string;

    @IsNumber()
    slotId: number;
}