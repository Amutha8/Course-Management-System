import { Module } from '@nestjs/common';
import { ProgressTrackController } from './progress-track.controller';
import { ProgressTrackService } from './progress-track.service';
import { MongooseModule } from '@nestjs/mongoose';
import { ProgressTrackSchema } from './schemas/createProgreeTrackSchema';

@Module({
   imports:[MongooseModule.forFeature([{name:'ProgressTrack',schema:ProgressTrackSchema}])],
  controllers: [ProgressTrackController],
  providers: [ProgressTrackService],
  exports: [ProgressTrackService], 
})
export class ProgressTrackModule {}
