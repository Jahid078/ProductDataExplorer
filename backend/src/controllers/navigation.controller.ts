import { Controller, Get } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Navigation } from '../entities/navigation.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Controller('api/navigation')
export class NavigationController {
  constructor(@InjectRepository(Navigation) private navRepo: Repository<Navigation>){}

  @Get()
  async list(){
    return await this.navRepo.find();
  }
}
