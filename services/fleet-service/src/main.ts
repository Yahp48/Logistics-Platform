import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.setGlobalPrefix('api/v1');
  app.enableCors();
  
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  const port = process.env.FLEET_SERVICE_PORT || 3003;
  await app.listen(port);
  
  console.log(`🚀 Fleet Service: http://localhost:${port}`);
}

bootstrap();