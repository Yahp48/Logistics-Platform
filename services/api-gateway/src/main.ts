import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.setGlobalPrefix('api/v1');
  app.enableCors();

  const port = process.env.GATEWAY_PORT || 4000;
  await app.listen(port);
  
  console.log(`🚀 API Gateway: http://localhost:${port}`);
}

bootstrap();