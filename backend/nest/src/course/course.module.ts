import { Module } from '@nestjs/common';
import { CourseController } from './course.controller';
import { CourseService } from './course.service';
import { CourseSchema } from './schemas/courseschema';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from 'src/auth/auth.module';
import { AuthGuard } from '@nestjs/passport';
import { NotificationGateway } from 'src/notification.gateway';
import { NotificationModule } from './notification.module';
import { ElasticsearchModule } from '@nestjs/elasticsearch';
import { ClientsModule, Transport } from '@nestjs/microservices';
@Module({
  imports:[
    AuthModule,
    ElasticsearchModule.register({
      node: 'http://localhost:9200', 
    }),
    ClientsModule.register([
      {
        name: 'KAFKA_SERVICE',
        transport: Transport.KAFKA,
        options: {
          client: {
            brokers: ['localhost:9092'],
          },
          consumer: {
            groupId: 'course-consumer',
          },
        },
      },
    ]),
    MongooseModule.forFeature([{name:'Course',schema:CourseSchema}]),NotificationModule],
  controllers: [CourseController],
  providers: [CourseService],
  exports: [CourseService,MongooseModule]
})
export class CourseModule {}
