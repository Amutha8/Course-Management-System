import { IsNotEmpty, IsArray, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateEnrollDto {
  @ApiProperty({ description: 'Course IDs to add' })
  @IsNotEmpty()
  @IsArray()
  @IsString({ each: true })  
  courseid: string[];
}
