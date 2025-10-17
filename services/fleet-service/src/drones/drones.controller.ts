import { Controller, Get, Post, Put, Delete, Body, Param, Query } from '@nestjs/common';
import { DronesService } from './drones.service';
import { CreateDroneDto, UpdateDroneDto } from './dto';

@Controller('drones')
export class DronesController {
  constructor(private dronesService: DronesService) {}

  @Post()
  create(@Body() dto: CreateDroneDto) {
    return this.dronesService.create(dto);
  }

  @Get()
  findAll(@Query('page') page?: string, @Query('limit') limit?: string) {
    return this.dronesService.findAll(
      page ? parseInt(page) : 1,
      limit ? parseInt(limit) : 20
    );
  }

  @Get('available')
  getAvailable() {
    return this.dronesService.getAvailable();
  }

  @Get('stats')
  getStats() {
    return this.dronesService.getStats();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.dronesService.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdateDroneDto) {
    return this.dronesService.update(id, dto);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.dronesService.delete(id);
  }
}