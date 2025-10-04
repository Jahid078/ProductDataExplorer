import { Module } from '@nestjs/common';
import { TypeOrmModule } from 'typeorm';
import { Navigation } from './entities/navigation.entity';
import { Category } from './entities/category.entity';
import { Product } from './entities/product.entity';
import { ProductDetail } from './entities/product_detail.entity';
import { NavigationController } from './controllers/navigation.controller';
import { ProductController } from './controllers/product.controller';
import { ScrapeService } from './services/scrape.service';
import { ProductService } from './services/product.service';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.DATABASE_URL,
      entities: [Navigation, Category, Product, ProductDetail],
      synchronize: true,
      logging: false
    }),
    TypeOrmModule.forFeature([Navigation, Category, Product, ProductDetail])
  ],
  controllers: [NavigationController, ProductController],
  providers: [ScrapeService, ProductService]
})
export class AppModule {}
