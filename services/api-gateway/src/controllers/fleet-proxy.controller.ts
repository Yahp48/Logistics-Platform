import { Controller, Post, Get, Body, Res } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Controller('drones')
export class FleetProxyController {
  private baseUrl = 'http://localhost:3003/api/v1/drones';

  constructor(private httpService: HttpService) {}

  @Post()
  async create(@Body() body, @Res() res) {
    try {
      const response = await firstValueFrom(this.httpService.post(this.baseUrl, body));
      return res.status(response.status).json(response.data);
    } catch (error) {
      return res.status(error.response?.status || 500).json(error.response?.data);
    }
  }

  @Get()
  async findAll(@Res() res) {
    try {
      const response = await firstValueFrom(this.httpService.get(this.baseUrl));
      return res.status(response.status).json(response.data);
    } catch (error) {
      return res.status(error.response?.status || 500).json(error.response?.data);
    }
  }

  @Get('stats')
  async stats(@Res() res) {
    try {
      const response = await firstValueFrom(this.httpService.get(`${this.baseUrl}/stats`));
      return res.status(response.status).json(response.data);
    } catch (error) {
      return res.status(error.response?.status || 500).json(error.response?.data);
    }
  }
}