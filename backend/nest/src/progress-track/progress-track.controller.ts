import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiParam,
  ApiBody,
  ApiResponse,
} from '@nestjs/swagger';
import { CreateProgressTrackdto } from './dto/progress-track-dto';
import { ProgressTrackService } from './progress-track.service';

@ApiTags('Progress Tracking')
@Controller('progress-track')
export class ProgressTrackController {
  constructor(private progressTrackservice: ProgressTrackService) {}
  @Post('/PostProgress')
  @ApiOperation({ summary: 'Create a new progress entry' })
  @ApiResponse({ status: 201, description: 'Progress created successfully' })
  @ApiResponse({ status: 400, description: 'Bad Request' })
  async progresspost(@Body() progress: CreateProgressTrackdto) {
    return this.progressTrackservice.create(progress);
  }

  @Get()
  @ApiOperation({ summary: 'Get all progress entries' })
  async progressfind() {
    return this.progressTrackservice.getinfo();
  }

  @Put('/course/:courseid/user/:userId')
  @ApiOperation({ summary: 'Update progress for a specific course' })
  @ApiParam({
    name: 'id',
    required: true,
    description: 'Course ID to update progress',
  })
  @ApiResponse({ status: 200, description: 'Progress updated successfully' })
  async update(
    @Param('courseid') courseid: string,
    @Param('userId') userId: string,
    @Body() progressData: { progressValue: number },
  ) {
    return this.progressTrackservice.updateProgress(
      courseid,
      userId,
      progressData,
    );
  }
  @Get('/course/:courseid/user/:userId')
  @ApiOperation({ summary: 'Get user progress for a specific course' })
  @ApiParam({ name: 'courseid', required: true })
  @ApiParam({ name: 'userId', required: true })
  async getUserCourseProgress(
    @Param('courseid') courseid: string,
    @Param('userId') userId: string,
  ) {
    return this.progressTrackservice.findUserCourseProgress(courseid, userId);
  }

  @Get('/user-progress/:userId')
  @ApiOperation({ summary: 'Get user progress by user ID' })
  @ApiParam({
    name: 'userId',
    required: true,
    description: 'User ID for progress tracking',
  })
  @ApiResponse({
    status: 200,
    description: 'User progress retrieved successfully',
  })
  async getUserProgress(@Param('userId') userId: string) {
    return await this.progressTrackservice.findUserProgress(userId);
  }
}
