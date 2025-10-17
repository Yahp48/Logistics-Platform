import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { RouteService } from './route.service';

@Controller('routes')
export class RouteController {
  constructor(private readonly routeService: RouteService) {}

  @Post('calculate')
  async calculateRoute(@Body() dto: any) {
    return this.routeService.calculateRoute(dto);
  }

  @Post('optimize')
  async optimizeMultiStop(@Body() dto: any) {
    return this.routeService.optimizeMultiStop(dto);
  }

  @Get(':id')
  async getRoute(@Param('id') id: string) {
    return this.routeService.getRoute(id);
  }
}