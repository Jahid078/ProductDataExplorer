import { Controller, Get, Param, Post } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Product } from '../entities/product.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { ScrapeService } from '../services/scrape.service';

@Controller('api/products')
export class ProductController {
  constructor(
    @InjectRepository(Product) private productRepo: Repository<Product>,
    private scrapeService: ScrapeService
  ){}

  @Get()
  async list(){
    return await this.productRepo.find({ take: 50 });
  }

  @Get(':id')
  async get(@Param('id') id: string){
    return await this.productRepo.findOneBy({ id: Number(id) });
  }

  // Trigger on-demand scrape (stub)
  @Post(':id/scrape')
  async scrape(@Param('id') id: string){
    const p = await this.productRepo.findOneBy({ id: Number(id) });
    if(!p) return { error: 'not found' };
    const result = await this.scrapeService.scrapeProduct(p.source_url);
    return { ok: true, result };
  }
}
