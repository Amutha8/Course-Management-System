import { Test, TestingModule } from '@nestjs/testing';
import { EnrollUserController } from './enroll-user.controller';

describe('EnrollUserController', () => {
  let controller: EnrollUserController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EnrollUserController],
    }).compile();

    controller = module.get<EnrollUserController>(EnrollUserController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
