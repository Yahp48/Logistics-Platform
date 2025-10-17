import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TrackingGateway } from './tracking.gateway';
import { RedisService } from './redis.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
  ],
  providers: [TrackingGateway, RedisService],
})
export class AppModule {}