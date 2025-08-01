import { Type } from "class-transformer";
import { IsArray, IsOptional, IsString, ValidateNested } from "class-validator";

export class MedicationDto{
    @IsString()
    medication: string;

    @IsString()
    dosage: string;

    @IsString()
    frequency: string;

    @IsString()
    reason: string;
}

export class CreateMedicalHstoryDto{
    @IsString()
    @IsOptional()
    conditions?: string;

    @IsString()
    @IsOptional()
    allergies?:string;

    @IsArray()
    @ValidateNested({each: true})
    @Type(()=>MedicationDto)
    medications: MedicationDto[];

    @IsOptional()
    @IsArray()
    @IsString({each: true})
    documents?: string[];
}