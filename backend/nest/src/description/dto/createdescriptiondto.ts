import { IsNotEmpty, IsArray, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class createDescriptionDto {
  @ApiProperty({ description: 'Course ID' })
  @IsNotEmpty()
  @IsString()
  courseId: string;

  @ApiProperty({ description: 'Learning points' })
  @IsNotEmpty()
  @IsArray()
  @IsString({ each: true })
  learningPoints: string[];

  @ApiProperty({ description: 'Course description' })
  @IsArray()
  @IsNotEmpty()
  @IsString({ each: true })
  description: string[];
}
