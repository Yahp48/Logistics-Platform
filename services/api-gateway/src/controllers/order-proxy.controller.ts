import { Controller, Post, Get, Put, Param, Body, Res } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Controller('orders')
export class OrderProxyController {
  private baseUrl = 'http://localhost:3002/api/v1/orders';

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