import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { OnApplicationBootstrap } from '@nestjs/common';
import { Server, Socket } from 'socket.io';
import { RedisService } from './redis.service';

@WebSocketGateway({
  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    credentials: true,
  },
})
export class TrackingGateway 
  implements OnGatewayConnection, OnGatewayDisconnect, OnApplicationBootstrap {
  
  @WebSocketServer()
  server: Server;

  private orderSubscriptions = new Map<string, Set<string>>();

  constructor(private readonly redisService: RedisService) {}

  async onApplicationBootstrap() {
    await this.setupRedisSubscriptions();
  }

  async handleConnection(client: Socket) {
    console.log(`Client connected: ${client.id}`);
  }

  async handleDisconnect(client: Socket) {
    console.log(`Client disconnected: ${client.id}`);
    this.orderSubscriptions.forEach((sockets) => {
      sockets.delete(client.id);
    });
  }

  @SubscribeMessage('order:subscribe')
  handleOrderSubscribe(client: Socket, orderId: string) {
    console.log(`Client ${client.id} subscribed to order ${orderId}`);
    
    if (!this.orderSubscriptions.has(orderId)) {
      this.orderSubscriptions.set(orderId, new Set());
    }
    this.orderSubscriptions.get(orderId).add(client.id);
    
    client.join(`order:${orderId}`);
  }

  @SubscribeMessage('order:unsubscribe')
  handleOrderUnsubscribe(client: Socket, orderId: string) {
    console.log(`Client ${client.id} unsubscribed from order ${orderId}`);
    
    const subscribers = this.orderSubscriptions.get(orderId);
    if (subscribers) {
      subscribers.delete(client.id);
      if (subscribers.size === 0) {
        this.orderSubscriptions.delete(orderId);
      }
    }
    
    client.leave(`order:${orderId}`);
  }

  @SubscribeMessage('fleet:subscribe')
  handleFleetSubscribe(client: Socket) {
    console.log(`Client ${client.id} subscribed to fleet updates`);
    client.join('fleet:all');
  }

  private async setupRedisSubscriptions() {
    await this.redisService.subscribe('drone:location:update', (message) => {
      const data = JSON.parse(message);
      this.server.emit('drone:location:update', data);
      
      if (data.orderId) {
        this.server.to(`order:${data.orderId}`).emit('order:tracking:update', data);
      }
    });

    await this.redisService.subscribe('order:status:update', (message) => {
      const data = JSON.parse(message);
      this.server.to(`order:${data.orderId}`).emit('order:status:update', data);
    });

    await this.redisService.subscribe('fleet:status:update', (message) => {
      const data = JSON.parse(message);
      this.server.to('fleet:all').emit('fleet:status:update', data);
    });

    console.log('Redis subscriptions established');
  }
}