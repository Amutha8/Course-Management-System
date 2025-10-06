import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsNumber,
  IsString,
} from 'class-validator';

export class Createcoursedto {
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

  @ApiProperty({ description: 'Course Description' })
  @IsNotEmpty()
  @IsString()
  description: string;

  @ApiProperty({ description: 'Course Price' })
  @IsNumber()
  price: number;
}
