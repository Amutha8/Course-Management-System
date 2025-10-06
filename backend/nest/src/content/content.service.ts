import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Progress } from './schemas/progress.schems';
import * as mongoose from 'mongoose';
@Injectable()
export class ProgressService {
  constructor(
    @InjectModel(Progress.name)
    private ProgressModel: mongoose.Model<Progress>,
  ) {}

  async Progresspost(content: Progress): Promise<Progress> {
    const Progress = await this.ProgressModel.create(content);
    return Progress;
  }

  async Progressfind() {
    const Progress = await this.ProgressModel.find();
    return Progress;
  }
  async findById(courseid: string) {
    const course = await this.ProgressModel.findOne({ courseid });
    if (!course) throw new NotFoundException('No Course found for this id');

    return course;
  }
}
