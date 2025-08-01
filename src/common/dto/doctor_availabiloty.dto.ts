import { IsArray, IsNotEmpty, IsString, Matches } from "class-validator";

export class CreateDoctorAvailabilityDto {
  @IsArray()
  @IsNotEmpty({ each: true })
  weekDays: string[];

  @IsString()
  @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/, {
    message: "Invalid start time format (hh:mm)",
  })
  startTime: string;

  @IsString()
  @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/, {
    message: "Invalid end time format (hh:mm)",
  })
  endTime: string;
}
