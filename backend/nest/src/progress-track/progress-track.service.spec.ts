import { Test, TestingModule } from '@nestjs/testing';
import { ProgressTrackService } from './progress-track.service';

describe('ProgressTrackService', () => {
  let service: ProgressTrackService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProgressTrackService],
    }).compile();

    service = module.get<ProgressTrackService>(ProgressTrackService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
