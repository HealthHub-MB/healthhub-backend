import { IsEmail, IsEnum, IsNotEmpty, IsString, MinLength } from "class-validator";

export enum UserRole{
    PATIENT="patient",
    DOCTOR="doctor"
}

export class CreateUserDto{
    @IsString()
    @IsNotEmpty()
    fullName: string;

    @IsEmail()
    @IsNotEmpty()
    email: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(6,{message: 'Password must be at least 6 characters'})
    password: string;

    @IsEnum(UserRole, {message: "Role must be either 'patient' or 'doctor'"})
    role: UserRole;
}