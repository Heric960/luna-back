import { Test, TestingModule } from '@nestjs/testing';
import { PlataforsController } from './platafors.controller';
import { PlataforsService } from './platafors.service';

describe('PlataforsController', () => {
  let controller: PlataforsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PlataforsController],
      providers: [PlataforsService],
    }).compile();

    controller = module.get<PlataforsController>(PlataforsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
