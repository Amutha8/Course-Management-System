import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class Createprogressdto {
  _id: string;
  @ApiProperty({ example: 'userid', description: 'Content for the course' })
  @IsNotEmpty()
  @IsString()
  courseid: string;

  @ApiProperty({ description: 'First content of the course' })
  @IsNotEmpty()
  @IsString()
  firstcontent: string;

  @ApiProperty({ description: 'Second content of the course' })
  @IsNotEmpty()
  @IsString()
  secondcontent: string;

  @ApiProperty({ description: 'Third content of the course' })
  @IsNotEmpty()
  @IsString()
  thirdcontent: string;

  @ApiProperty({ description: 'Fourth content of the course' })
  @IsNotEmpty()
  @IsString()
  fourthcontent: string;
  @ApiProperty({ description: 'Fifth content of the course' })
  @IsNotEmpty()
  @IsString()
  fifthcontent: string;
}
