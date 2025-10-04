import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { Navigation } from './entities/navigation.entity';
import { Category } from './entities/category.entity';
import { Product } from './entities/product.entity';

const ds = new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL || 'postgres://postgres:postgres@localhost:5432/product_explorer',
  entities: [Navigation, Category, Product],
  synchronize: true
});

async function run(){
  await ds.initialize();
  const navRepo = ds.getRepository(Navigation);
  const catRepo = ds.getRepository(Category);
  const prodRepo = ds.getRepository(Product);
  await navRepo.save({ title: 'Books', slug: 'books' });
  await catRepo.save({ navigation: { id:1 } as any, title: "Children's Books", slug: 'childrens-books', product_count: 10 });
  await prodRepo.save({ source_id: 'WOB-123', title: 'Sample Book', price: '299', currency: 'INR', image_url: '/images/sample.jpg', source_url: 'https://www.worldofbooks.com/sample-product' });
  console.log('Seeded sample data.');
  process.exit(0);
}
run().catch(e=>{ console.error(e); process.exit(1); });
