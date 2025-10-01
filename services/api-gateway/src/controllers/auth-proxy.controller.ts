import { Controller, Post, Get, All, Req, Res, Body } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Controller('auth')
export class AuthProxyController {
  constructor(private httpService: HttpService) {}

  @Post('register')
  async register(@Body() body, @Res() res) {
    try {
      const response = await firstValueFrom(
        this.httpService.post('http://localhost:3001/api/v1/auth/register', body)
      );
      return res.status(response.status).json(response.data);
    } catch (error) {
      return res.status(error.response?.status || 500).json(error.response?.data || { message: 'Error' });
    }
  }

  @Post('login')
  async login(@Body() body, @Res() res) {
    try {
      const response = await firstValueFrom(
        this.httpService.post('http://localhost:3001/api/v1/auth/login', body)
      );
      return res.status(response.status).json(response.data);
    } catch (error) {
      return res.status(error.response?.status || 500).json(error.response?.data || { message: 'Error' });
    }
  }
}