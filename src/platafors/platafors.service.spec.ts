import { Test, TestingModule } from '@nestjs/testing';
import { PlataforsService } from './platafors.service';

describe('PlataforsService', () => {
  let service: PlataforsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PlataforsService],
    }).compile();

    service = module.get<PlataforsService>(PlataforsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
