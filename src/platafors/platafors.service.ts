import { Injectable } from '@nestjs/common';
import { CreatePlataforDto } from './dto/create-platafor.dto';
import { UpdatePlataforDto } from './dto/update-platafor.dto';

@Injectable()
export class PlataforsService {
  create(createPlataforDto: CreatePlataforDto) {
    return 'This action adds a new platafor';
  }

  findAll() {
    return `This action returns all platafors`;
  }

  findOne(id: number) {
    return `This action returns a #${id} platafor`;
  }

  update(id: number, updatePlataforDto: UpdatePlataforDto) {
    return `This action updates a #${id} platafor`;
  }

  remove(id: number) {
    return `This action removes a #${id} platafor`;
  }
}
