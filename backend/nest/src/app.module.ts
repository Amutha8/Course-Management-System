import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './auth/auth.module';
import { CourseModule } from './course/course.module';
import { ContactModule } from './contact/contact.module';
import { ProgressModule } from './content/content.module';
import { ProgressTrackModule } from './progress-track/progress-track.module';
import { EnrollUserModule } from './enroll-user/enroll-user.module';
import { DescriptionModule } from './description/description.module';
import { AuthorsModule } from './authors/authors.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: './.env',
      isGlobal: true,
    }),
    //MongooseModule.forRoot('mongodb://localhost:27017/nestregister'),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        uri: configService.get<string>('DB_URL'),
      }),
      inject: [ConfigService],
    }),
    AuthModule,
    CourseModule,
    ContactModule,
    ProgressModule,
    ProgressTrackModule,
    EnrollUserModule,
    DescriptionModule,
    AuthorsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
