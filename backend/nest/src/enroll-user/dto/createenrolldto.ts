import { IsNotEmpty, IsArray, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class EnrollUserDto {
  @ApiProperty({ description: 'User ID' })
  @IsNotEmpty()
  @IsString()
  userId: string;

  @ApiProperty({ description: 'User Email' })
  @IsNotEmpty()
  @IsString()
  email: string;

  @ApiProperty({ description: 'List of Course IDs' })
  @IsArray()
  @IsNotEmpty()
  @IsString({ each: true }) 
  courseid: string[];
}
