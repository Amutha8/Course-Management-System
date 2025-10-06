import { ApiProperty } from '@nestjs/swagger';
import {
  IsEnum,
  IsEmpty,
  IsNotEmpty,
  IsNumber,
  IsString,
} from 'class-validator';

export class Updatecoursedto {
  _id: string;
  @ApiProperty({ description: 'Course Image' })
  @IsNotEmpty()
  image: string;

  @ApiProperty({ description: 'Course Title' })
  @IsNotEmpty()
  @IsString()
  title: string;

  @ApiProperty({ description: 'Course Author' })
  @IsNotEmpty()
  @IsString()
  author: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Course Description' })
  @IsString()
  description: string;

  @ApiProperty({ description: 'Course Price' })
  @IsNumber()
  price: number;
}
