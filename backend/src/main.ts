import { NestFactory } from '@nestjs/core';
import { AppModule } from './module';
import * as rateLimit from 'express-rate-limit';

async function bootstrap(){
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  app.use(rateLimit({ windowMs: 60*1000, max: 60 }));
  await app.listen(process.env.PORT || 4000);
  console.log('Backend running on', process.env.PORT || 4000);
}
bootstrap();
