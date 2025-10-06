import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';

import * as mongoose from 'mongoose';
import { ProgressTrack } from './schemas/createProgreeTrackSchema';
@Injectable()
export class ProgressTrackService {
  constructor(
    @InjectModel(ProgressTrack.name)
    private ProgressTrackModel: mongoose.Model<ProgressTrack>,
  ) {}

  async create(Trackinfo: ProgressTrack) {
    const progressValue = await this.ProgressTrackModel.create(Trackinfo);
    return progressValue;
  }

  async getinfo() {
    const progressValue = await this.ProgressTrackModel.find();
    return progressValue;
  }
  async updateProgress(
    courseid: string,
    userId: string,
    updateData: { progressValue: number },
  ) {
    const progress = await this.ProgressTrackModel.findOneAndUpdate(
      { courseid, userId },
      updateData,
      { new: true },
    );

    if (!progress) {
      throw new NotFoundException(
        'No progress found for this user in this course',
      );
    }

    return progress;
  }
  async findUserCourseProgress(courseid: string, userId: string) {
    const progress = await this.ProgressTrackModel.findOne({
      courseid,
      userId,
    });
    if (!progress) {
      throw new NotFoundException('No progress found for this user and course');
    }
    return progress;
  }

  async findUserProgress(userId: string) {
    const progress = await this.ProgressTrackModel.find({
      userId: String(userId),
    });

    if (!progress || progress.length === 0)
      throw new NotFoundException('No progress found for this user');

    return progress;
  }
}
