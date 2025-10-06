import { Module } from '@nestjs/common';
import { DescriptionController } from './description.controller';
import { DescriptionService } from './description.service';
import { MongooseModule } from '@nestjs/mongoose';
import { DescriptionSchema } from './schemas/descriptionschema';

@Module({
  imports: [
      MongooseModule.forFeature([{ name: 'Description', schema: DescriptionSchema }]),
    ],
  controllers: [DescriptionController],
  providers: [DescriptionService],
  exports: [DescriptionService,MongooseModule], 
})
export class DescriptionModule {}
