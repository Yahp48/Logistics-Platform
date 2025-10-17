import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { RouteController } from './route.controller';
import { RouteService } from './route.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
  ],
  controllers: [RouteController],
  providers: [RouteService],
})
export class AppModule {}