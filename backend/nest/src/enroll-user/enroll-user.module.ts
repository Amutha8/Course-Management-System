import { Module } from '@nestjs/common';
import { EnrollUserController } from './enroll-user.controller';
import { EnrollUserService } from './enroll-user.service';
import { EnrollUserSchema } from './schemas/enrollschema';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: 'EnrollUser', schema: EnrollUserSchema }]),
  ],
  controllers: [EnrollUserController],
  providers: [EnrollUserService],
  exports: [EnrollUserService,MongooseModule],
})
export class EnrollUserModule {}


