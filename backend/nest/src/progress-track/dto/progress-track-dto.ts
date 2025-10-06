import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateProgressTrackdto {
  _id: string;
  @ApiProperty({
    example: 'give courseId',
    description: 'CourseId for the course',
  })
  @IsNotEmpty()
  @IsString()
  courseid: string;

  @ApiProperty({ example: 'give userId', description: 'userId of the user' })
  @IsNotEmpty()
  @IsString()
  userId: string;

  @ApiProperty({ example: '', description: 'Value of the progress' })
  @IsNotEmpty()
  progressValue: number;
}
