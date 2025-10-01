import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { HttpModule } from '@nestjs/axios';
import { AuthProxyController } from './controllers/auth-proxy.controller';
import { OrderProxyController } from './controllers/order-proxy.controller';
import { FleetProxyController } from './controllers/fleet-proxy.controller';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    HttpModule,
  ],
  controllers: [
    AuthProxyController,
    OrderProxyController,
    FleetProxyController,
  ],
})
export class AppModule {}