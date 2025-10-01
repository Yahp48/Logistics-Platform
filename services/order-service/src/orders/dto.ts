import { IsString, IsNumber, IsOptional, IsEnum, Min } from 'class-validator';

export enum OrderStatus {
  PENDING = 'PENDING',
  ASSIGNED = 'ASSIGNED',
  PICKED_UP = 'PICKED_UP',
  IN_TRANSIT = 'IN_TRANSIT',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED',
}

export enum OrderPriority {
  NORMAL = 'NORMAL',
  URGENT = 'URGENT',
  CRITICAL = 'CRITICAL',
}

export class CreateOrderDto {
  @IsString()
  customerId: string;

  @IsString()
  storeId: string;

  @IsString()
  pickupAddress: string;

  @IsString()
  deliveryAddress: string;

  @IsNumber()
  @Min(0.1)
  packageWeight: number;

  @IsEnum(OrderPriority)
  @IsOptional()
  priority?: OrderPriority;
}

export class UpdateOrderDto {
  @IsEnum(OrderStatus)
  @IsOptional()
  status?: OrderStatus;

  @IsString()
  @IsOptional()
  droneId?: string;
}