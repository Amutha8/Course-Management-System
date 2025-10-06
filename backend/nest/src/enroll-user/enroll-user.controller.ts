import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { EnrollUserService } from './enroll-user.service';
import { EnrollUserDto } from './dto/createenrolldto';
import { UpdateEnrollDto } from './dto/updateenroll.dto';
import { MessagePattern, Payload } from '@nestjs/microservices';

@ApiTags('enrolls')
@Controller('enroll')
export class EnrollUserController {
  @MessagePattern('course-events')
  handleCourseCreated(@Payload() message: any) {
    console.log('Received Kafka Message:', message.value);
  }

  constructor(private readonly enrollUserService: EnrollUserService) {}

  @Post('/userEnroll')
  @ApiOperation({ summary: 'Enroll user in courses' })
  @ApiResponse({ status: 201, description: 'Enrolled successfully' })
  async enroll(@Body() enrollDto: EnrollUserDto) {
    return this.enrollUserService.enroll(enrollDto);
  }

  @Get('getEnrollUser')
  @ApiOperation({ summary: 'Get all enrolled users' })
  async enrolledUsers() {
    return this.enrollUserService.enrolledUsers();
  }
  @Get('getUser/:id')
  @ApiOperation({ summary: 'Get all enrolled users by id' })
  async enrolledUserbyid(@Param('id') userId: string) {
    return this.enrollUserService.enrolledUserbyId(userId);
  }

  @Delete('/deleteUser/:id')
  @ApiOperation({ summary: 'Delete user by ID' })
  async deleteUser(@Param('id') id: string) {
    return this.enrollUserService.deleteUser(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Add new courses for user' })
  async updateCourses(
    @Param('id') userId: string,
    @Body() updateDto: UpdateEnrollDto,
  ) {
    return this.enrollUserService.updateById(userId, updateDto.courseid);
  }
}
