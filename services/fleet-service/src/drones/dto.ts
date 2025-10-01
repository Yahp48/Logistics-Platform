import { IsString, IsNumber, IsEnum, IsOptional, Min, Max } from 'class-validator';

export enum DroneStatus {
  ACTIVE = 'ACTIVE',
  CHARGING = 'CHARGING',
  MAINTENANCE = 'MAINTENANCE',
  OFFLINE = 'OFFLINE',
}

export class CreateDroneDto {
  @IsString()
  name: string;

  @IsString()
  @IsOptional()
  model?: string;

  @IsNumber()
  @Min(1)
  @Max(50)
  @IsOptional()
  maxPayloadKg?: number;

  @IsNumber()
  @Min(1)
  @Max(100)
  @IsOptional()
  maxRangeKm?: number;
}

export class UpdateDroneDto {
  @IsEnum(DroneStatus)
  @IsOptional()
  status?: DroneStatus;

  @IsNumber()
  @Min(0)
  @Max(100)
  @IsOptional()
  batteryLevel?: number;

  @IsString()
  @IsOptional()
  currentOrderId?: string;
}