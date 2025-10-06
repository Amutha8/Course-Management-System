import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Course } from './schemas/courseschema';
import { InjectModel } from '@nestjs/mongoose';
import * as mongoose from 'mongoose';
import { NotificationGateway } from 'src/notification.gateway';
import { Inject, OnModuleInit } from '@nestjs/common';
//import { ClientKafka } from '@nestjs/microservices';
import { ElasticsearchService } from '@nestjs/elasticsearch';
import { Createcoursedto } from './dto/createcourse.dto';

@Injectable()
export class CourseService implements OnModuleInit {
  async onModuleInit() {
    // await this.kafkaClient.connect();
  }
  constructor(
    @InjectModel(Course.name)
    private courseModel: mongoose.Model<Course>,
    private notificationGateway: NotificationGateway,
    private readonly elasticsearchService: ElasticsearchService,
    //@Inject('KAFKA_SERVICE')
    //private readonly kafkaClient: ClientKafka,
  ) {}

  async getallcourse() {
    const course = this.courseModel.find();
    return course;
  }

  async findById(_id: string) {
    const course = await this.courseModel.findById({ _id });
    if (!course) throw new NotFoundException('No Course find for this id');
    return course;
  }
  async create(course: Createcoursedto): Promise<Course> {
    const res = await this.courseModel.create(course);

    const eventPayload = {
      event: 'COURSE_CREATED',
      courseId: res._id,
      title: res.title,
      createdAt: new Date().toISOString(),
    };
    // this.kafkaClient.emit('course-events', eventPayload);
    // console.log('Kafka Event Emitted:', eventPayload);

    //this.notificationGateway.notifyUsers(res);
    await this.elasticsearchService.index({
      index: 'courses',
      id: res._id.toString(), // use DB id
      document: {
        id: res._id.toString(),
        title: res.title,
        description: res.description,
        author: res.author,
      },
    });

    return res;
  }
  async searchCoursesElastic(query: string) {
    const result = await this.elasticsearchService.search({
      index: 'courses',
      query: {
        multi_match: {
          query,
          fields: ['title', 'description'],
        },
      },
    });

    return result.hits.hits.map((hit: any) => hit._source);
  }

  async searchCourses(query: string) {
  const courses = await this.courseModel.find({
    $or: [
      { title: { $regex: query, $options: 'i' } },
      { description: { $regex: query, $options: 'i' } },
    ],
  });
  return courses;
}


  async updateById(_id: string, course: Course) {
    return await this.courseModel.findByIdAndUpdate(_id, course, {
      new: true,
      runValidators: true,
    });
  }

  async deleteById(id: string) {
    return await this.courseModel.findByIdAndDelete(id);
  }
}
