import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateOrderDto, UpdateOrderDto, OrderStatus } from './dto';

@Injectable()
export class OrdersService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateOrderDto) {
    const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    
    const basePrice = 10;
    const distancePrice = Math.random() * 10 + 5;
    const weightPrice = dto.packageWeight * 2;
    const priorityMultiplier = dto.priority === 'CRITICAL' ? 2 : dto.priority === 'URGENT' ? 1.5 : 1;
    const totalPrice = (basePrice + distancePrice + weightPrice) * priorityMultiplier;

    const order = await this.prisma.order.create({
      data: {
        orderNumber,
        customerId: dto.customerId,
        storeId: dto.storeId,
        pickupAddress: dto.pickupAddress,
        deliveryAddress: dto.deliveryAddress,
        packageWeight: dto.packageWeight,
        priority: dto.priority || 'NORMAL',
        status: OrderStatus.PENDING,
        totalPrice: Math.round(totalPrice * 100) / 100,
        distance: Math.random() * 10 + 1,
        estimatedTime: Math.floor(Math.random() * 20 + 10),
      },
    });

    await this.prisma.orderTracking.create({
      data: {
        orderId: order.id,
        status: OrderStatus.PENDING,
        notes: 'Order created',
      },
    });

    return order;
  }

  async findAll(page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;
    
    const [orders, total] = await Promise.all([
      this.prisma.order.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.order.count(),
    ]);

    return {
      data: orders,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string) {
    const order = await this.prisma.order.findUnique({
      where: { id },
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    return order;
  }

  async update(id: string, dto: UpdateOrderDto) {
    await this.findOne(id);

    const order = await this.prisma.order.update({
      where: { id },
      data: dto,
    });

    if (dto.status) {
      await this.prisma.orderTracking.create({
        data: {
          orderId: id,
          status: dto.status,
          notes: `Status updated to ${dto.status}`,
        },
      });
    }

    return order;
  }

  async getTracking(orderId: string) {
    await this.findOne(orderId);

    return this.prisma.orderTracking.findMany({
      where: { orderId },
      orderBy: { timestamp: 'asc' },
    });
  }

  async getStats() {
    const [total, pending, delivered, inProgress] = await Promise.all([
      this.prisma.order.count(),
      this.prisma.order.count({ where: { status: 'PENDING' } }),
      this.prisma.order.count({ where: { status: 'DELIVERED' } }),
      this.prisma.order.count({ 
        where: { 
          status: { 
            in: ['ASSIGNED', 'PICKED_UP', 'IN_TRANSIT'] 
          } 
        } 
      }),
    ]);

    return {
      total,
      pending,
      delivered,
      inProgress,
      successRate: total > 0 ? Math.round((delivered / total) * 100) : 0,
    };
  }
}