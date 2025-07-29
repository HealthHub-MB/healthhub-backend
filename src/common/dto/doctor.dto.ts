import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateDoctorDto{
    @IsString()
    @IsNotEmpty()
    specialization: string;

    @IsString()
    @IsNotEmpty()
    gender: string;

    @IsString()
    @IsNotEmpty()
    officeAddress: string;

    @IsString()
    @IsNotEmpty()
    phoneNumber: string;

    @IsString()
    @IsOptional()
    bio?:string;
}