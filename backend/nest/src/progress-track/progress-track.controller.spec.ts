import { Test, TestingModule } from '@nestjs/testing';
import { ProgressTrackController } from './progress-track.controller';

describe('ProgressTrackController', () => {
  let controller: ProgressTrackController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProgressTrackController],
    }).compile();

    controller = module.get<ProgressTrackController>(ProgressTrackController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
