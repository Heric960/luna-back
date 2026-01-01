import { IsEnum, IsNotEmpty, IsOptional, IsObject, IsString, Length } from 'class-validator';
import { BotStatus } from '../enums/botStatus.enum';

export class CreateBotDto {
  
  @IsString()
  @IsNotEmpty({ message: 'O título do bot é obrigatório.' })
  @Length(3, 100, { message: 'O título deve ter entre 3 e 100 caracteres.' })
  title: string;

  @IsString()
  @IsOptional()
  @Length(0, 255, { message: 'A descrição não pode exceder 255 caracteres.' })
  description?: string;

  @IsObject({ message: 'A configuração deve ser um objeto JSON válido.' })
  @IsOptional()
  configuration?: Record<string, any>;

  @IsEnum(BotStatus, { message: 'Status inválido. Use: active, inactive ou error.' })
  @IsOptional()
  status?: BotStatus;
}