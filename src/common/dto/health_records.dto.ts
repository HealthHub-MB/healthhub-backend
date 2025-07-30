import { IsNotEmpty, IsString } from "class-validator";

export class CreateHealthRecordDto {
  @IsNotEmpty()
  @IsString()
  title: string;

//   @IsNotEmpty()
//   @IsString()
//   fileType: string;
}
