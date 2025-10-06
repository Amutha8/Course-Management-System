import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { DescriptionService } from './description.service';
import { createDescriptionDto } from './dto/createdescriptiondto';
import { updateDescriptionDto } from './dto/updatedescription.dto';

@ApiTags('Description')
@Controller('description')
export class DescriptionController {
  constructor(private readonly descriptionService: DescriptionService) {}

  @Post('/addDescription')
  @ApiOperation({ summary: 'Enroll user in courses' })
  @ApiResponse({ status: 201, description: 'Enrolled successfully' })
  async createDescription(@Body() descriptionDto: createDescriptionDto) {
    return this.descriptionService.createDescription(descriptionDto);
  }

  @Get()
  async descriptions() {
    return this.descriptionService.descriptions();
  }

  @Get('/getDescription/:id')
  async descriptionsById(@Param('id') courseId: string) {
    return await this.descriptionService.descriptionById(courseId);
  }

  @Put('/:id/learning-points') 
  async updateLearningPoints(@Param('id') courseId: string, @Body() updateDto: updateDescriptionDto) {
    return await this.descriptionService.updateLearningPoints(courseId, updateDto.learningPoints || []);
  }

  @Put('/:id/longDescription')
  async updateDescription(@Param('id') courseId: string, @Body() updateDto: updateDescriptionDto) {
    return await this.descriptionService.updateDescription(courseId, updateDto.description || []);
  }
}

