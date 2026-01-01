import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBotDto } from './dto/create-bot.dto';
import { UpdateBotDto } from './dto/update-bot.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Bot } from './entities/bot.entity';
import { Repository } from 'typeorm';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class BotsService {

  constructor(
    @InjectRepository(Bot)
    private readonly botRepository: Repository<Bot>,
    private readonly userService: UsersService,
  ) {}

  async create(createBotDto: CreateBotDto, userId: number): Promise<Bot> {

    const { title, description, configuration, status } = createBotDto;

    const bot = await this.botRepository.create({
      title,
      description,
      configuration,
      status,
      owner: { id: userId }
    });

    return await this.botRepository.save(bot);

  }

  async findAll(userId: number): Promise<Bot[]> {
      return await this.botRepository.find({
        where: {
          owner: { id: userId }, 
        },
        relations: ['logs'],
        order: {
          createdAt: 'DESC',
        } 
      })
  }

  async findOne(id: number, userId: number): Promise<Bot> {
    const bot = await this.botRepository.findOne({ 
      where: { 
        id: id ,
        owner: { id: userId }
       },
       relations: ['logs'] 
    });

    if (!bot) {
      throw new NotFoundException(`Bot com ID ${id} não encontrado ou você não tem permissão.`);
    }

    return bot;
  }

  async update(id: number, userId: number, updateBotDto: UpdateBotDto): Promise<Bot> {
      const bot = await this.botRepository.findOne({
        where: { 
          id: id,
          owner: { id: userId } 
        }, 
        relations: ['logs'],
      });

      if (!bot) {
        throw new NotFoundException(`Bot não encontrado ou você não tem permissão para editar!`);
      }
      
      const newBot = Object.assign(bot, updateBotDto);

      return await this.botRepository.save(newBot);
  
  }

  async remove(id: number, userId: number): Promise<any> {
    const bot = await this.findOne(id, userId);

    if (!bot) {
      throw new NotFoundException(`Bot não encontrado ou você não tem permissão para apagar!`);
    }

    return await this.botRepository.softDelete(bot);
    
  }

  async recover(id: number, userId: number): Promise<Bot> {
    const bot = await this.botRepository.findOne({
      where: { 
        id: id,
        owner: { id: userId } 
      }, 
      relations: ['logs'],
    });

    if (!bot) {
      throw new NotFoundException(`Instancia do bot não encontrada, ou ja ativo`);
    }

    await this.botRepository.restore(bot.id)

    return await this.botRepository.save(bot);

  }
}
