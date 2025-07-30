import { Type } from "class-transformer";
import { IsArray, IsNotEmpty, IsNumber, IsOptional, IsString, ValidateNested } from "class-validator";

class MedicationDto{
    @IsString()
    @IsNotEmpty()
    medication: string;

    @IsString()
    @IsNotEmpty()
    dosage:string;

    @IsString()
    @IsNotEmpty()
    frequency: string;

    @IsString()
    @IsNotEmpty()
    reason: string;
}

export class CompletePatientProfileDto{
    @IsNumber()
    age: number;

    @IsString()
    @IsNotEmpty()
    gender: string;

     @IsString()
    @IsNotEmpty()
    contactNumber: string;

    @IsString()
    @IsOptional()
    conditions?:string;

    @IsString()
    @IsOptional()
    allergies?:string;

    @IsArray()
    @ValidateNested({each: true})
    @Type(()=>MedicationDto)
    medications: MedicationDto[];
}