import { PartialType } from '@nestjs/mapped-types';
import { CreatePlataforDto } from './create-platafor.dto';

export class UpdatePlataforDto extends PartialType(CreatePlataforDto) {}
