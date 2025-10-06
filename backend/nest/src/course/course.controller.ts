import {
  Controller,
  Get,
  Post,
  Body,
  Put,
  Param,
  Delete,
  UseGuards,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { Createcoursedto } from './dto/createcourse.dto';
import { CourseService } from './course.service';
import { Updatecoursedto } from './dto/updatecourse.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { Query } from '@nestjs/common';

@Controller('course')
export class CourseController {
  @MessagePattern('course-events')
  handleCourseCreated(@Payload() message: any) {
    console.log('Received Kafka Message:', message.value);
  }
  constructor(private courseservice: CourseService) {}
  @Get('/search-course')
  async search(@Query('query') query: string) {
    return this.courseservice.searchCoursesElastic(query);
  }
  @Get('/search')
  async searchCourse(@Query('q') query: string) {
    return this.courseservice.searchCourses(query);
  }

  @Get()
 @ApiOperation({ summary: 'Get all Course entries' })
  async getallcourse() {
    return this.courseservice.getallcourse();
  }
  @Get(':id')
  @ApiOperation({ summary: 'Get Course by Id' })
  async getcourse(@Param('id') id: string) {
    return this.courseservice.findById(id);
  }

  @Post('createCourse')
  @ApiOperation({ summary: 'Create a new Course' })
  @ApiResponse({ status: 201, description: 'Course created successfully' })
  @ApiResponse({ status: 400, description: 'Bad Request' })
  @UsePipes(ValidationPipe)
  async createBook(@Body() course: Createcoursedto) {
    return this.courseservice.create(course);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update Course based on ID' })
  async updatecourse(@Param('id') id: string, @Body() course: Updatecoursedto) {
    return this.courseservice.updateById(id, course);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete Course based on ID' })
  async deletecourse(@Param('id') id: string) {
    return this.courseservice.deleteById(id);
  }
}
