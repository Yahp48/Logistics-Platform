import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DronesModule } from './drones/drones.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DronesModule,
  ],
})
export class AppModule {}