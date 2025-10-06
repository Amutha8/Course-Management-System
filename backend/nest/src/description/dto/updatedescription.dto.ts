import { IsArray, IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class updateDescriptionDto {

  @ApiProperty({ description: 'List of learning points' })
  @IsOptional()
  @IsString({ each: true })
  courseId:string
  
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  learningPoints?: string[];

  @ApiProperty({ description: 'Detailed course description' })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  description?: string[];
}
