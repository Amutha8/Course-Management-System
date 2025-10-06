import { Module } from '@nestjs/common';
import { ProgressController } from './content.controller';
import { ProgressService } from './content.service';
import { MongooseModule } from '@nestjs/mongoose';
import { ProgressSchema } from './schemas/progress.schems';

@Module({
  imports:[MongooseModule.forFeature([{name:'Progress',schema:ProgressSchema}])],
  controllers: [ProgressController],
  providers: [ProgressService]
})
export class ProgressModule {}
