import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { EnrollUserDto } from './dto/createenrolldto';
import { UpdateEnrollDto } from './dto/updateenroll.dto';
import { EnrollUser } from './schemas/enrollschema';
import { Inject, OnModuleInit } from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';

@Injectable()
export class EnrollUserService implements OnModuleInit {
  async onModuleInit() {
    //await this.kafkaClient.connect();
  }

  constructor(
    @InjectModel(EnrollUser.name) private enrollModel: Model<EnrollUser>,

    // @Inject('KAFKA_SERVICE')
    // private readonly kafkaClient: ClientKafka
  ) {}

  async enroll(userDto: EnrollUserDto): Promise<EnrollUser> {
    const res = await this.enrollModel.create(userDto);
    const eventPayload = {
      event: 'User Enrolled',
      courseId: res._id,
      title: userDto,
      createdAt: new Date().toISOString(),
    };

    //this.kafkaClient.emit('course-events', eventPayload);
    return res;
  }

  async enrolledUsers(): Promise<EnrollUser[]> {
    return await this.enrollModel.find();
  }

  async deleteUser(id: string) {
    const deletedUser = await this.enrollModel.findByIdAndDelete(id);
    if (!deletedUser) throw new NotFoundException('User not found');
    return { message: 'User deleted successfully' };
  }
  async enrolledUserbyId(userId: string) {
    return await this.enrollModel.findOne({ userId });
  }

  async updateById(userId: string, courses: string[]) {
    const updatedUser = await this.enrollModel.findOneAndUpdate(
      { userId },
      { $addToSet: { courseid: { $each: courses } } },
      { new: true, runValidators: true },
    );

    if (!updatedUser) throw new NotFoundException('User not found');
    return updatedUser;
  }
}
