import { Test, TestingModule } from '@nestjs/testing';
import { EnrollUserService } from './enroll-user.service';

describe('EnrollUserService', () => {
  let service: EnrollUserService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EnrollUserService],
    }).compile();

    service = module.get<EnrollUserService>(EnrollUserService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
