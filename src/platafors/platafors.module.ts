import { Module } from '@nestjs/common';
import { PlataforsService } from './platafors.service';
import { PlataforsController } from './platafors.controller';

@Module({
  controllers: [PlataforsController],
  providers: [PlataforsService],
})
export class PlataforsModule {}
