import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateDroneDto, UpdateDroneDto } from './dto';

@Injectable()
export class DronesService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateDroneDto) {
    return this.prisma.drone.create({
      data: {
        name: dto.name,
        model: dto.model,
        maxPayloadKg: dto.maxPayloadKg || 5.0,
        maxRangeKm: dto.maxRangeKm || 20.0,
        status: 'OFFLINE',
        batteryLevel: 100,
      },
    });
  }

  async findAll(page: number = 1, limit: number = 20) {
    const skip = (page - 1) * limit;
    
    const [drones, total] = await Promise.all([
      this.prisma.drone.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.drone.count(),
    ]);

    return {
      data: drones,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string) {
    const drone = await this.prisma.drone.findUnique({ where: { id } });
    if (!drone) throw new NotFoundException('Drone not found');
    return drone;
  }

  async update(id: string, dto: UpdateDroneDto) {
    await this.findOne(id);
    return this.prisma.drone.update({
      where: { id },
      data: dto,
    });
  }

  async delete(id: string) {
    await this.findOne(id);
    return this.prisma.drone.delete({ where: { id } });
  }

  async getAvailable() {
    return this.prisma.drone.findMany({
      where: {
        status: 'ACTIVE',
        currentOrderId: null,
        batteryLevel: { gte: 30 },
      },
    });
  }

  async getStats() {
    const [total, active, charging, maintenance, offline] = await Promise.all([
      this.prisma.drone.count(),
      this.prisma.drone.count({ where: { status: 'ACTIVE' } }),
      this.prisma.drone.count({ where: { status: 'CHARGING' } }),
      this.prisma.drone.count({ where: { status: 'MAINTENANCE' } }),
      this.prisma.drone.count({ where: { status: 'OFFLINE' } }),
    ]);

    return { total, active, charging, maintenance, offline };
  }
}