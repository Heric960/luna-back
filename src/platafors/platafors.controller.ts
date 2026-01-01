import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PlataforsService } from './platafors.service';
import { CreatePlataforDto } from './dto/create-platafor.dto';
import { UpdatePlataforDto } from './dto/update-platafor.dto';

@Controller('platafors')
export class PlataforsController {
  constructor(private readonly plataforsService: PlataforsService) {}

  @Post()
  create(@Body() createPlataforDto: CreatePlataforDto) {
    return this.plataforsService.create(createPlataforDto);
  }

  @Get()
  findAll() {
    return this.plataforsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.plataforsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePlataforDto: UpdatePlataforDto) {
    return this.plataforsService.update(+id, updatePlataforDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.plataforsService.remove(+id);
  }
}
