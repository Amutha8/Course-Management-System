import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class Contactdto {
  _id: string;
  @ApiProperty({ description: 'FirstName' })
  @IsNotEmpty()
  @IsString()
  firstname: string;


  @ApiProperty({ description: 'Email' })
  @IsNotEmpty()
  @IsString()
  email: string;

  @ApiProperty({ description: 'Message' })
  @IsNotEmpty()
  @IsString()
  message: string;
}
