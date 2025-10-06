import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { updateDescriptionDto } from './dto/updatedescription.dto';
import { Description } from './schemas/descriptionschema';
import { createDescriptionDto } from './dto/createdescriptiondto';

@Injectable()
export class DescriptionService {
  constructor(
    @InjectModel(Description.name) private descriptionModel: Model<Description>,
  ) {}

  async createDescription(descriptiondto: createDescriptionDto){
    return await this.descriptionModel.create(descriptiondto);
  }

  async descriptions(){
    return await this.descriptionModel.find();
  }

  async descriptionById(courseId:string) {
    return await this.descriptionModel.findOne({courseId});
  }

  async updateLearningPoints(courseId: string, courses: string[]) {
    const updatedLearn = await this.descriptionModel.findOneAndUpdate(
      { courseId }, 
      { $addToSet: { learningPoints: { $each: courses } } },  
      { new: true, runValidators: true }
    );

    if (!updatedLearn) throw new NotFoundException('courseid Not found');
    return updatedLearn;
  }

  async updateDescription(courseId: string, courses: string[]) {
    const updatedLearn = await this.descriptionModel.findOneAndUpdate(
      { courseId }, 
      { $addToSet: { description: { $each: courses } } },  
      { new: true, runValidators: true }
    );

    if (!updatedLearn) throw new NotFoundException('Not found');
    return updatedLearn;
  }
}
