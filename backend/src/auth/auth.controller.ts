import { Controller, Post, Body, Get, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt.guard';
@Controller('auth')
export class AuthController{
  constructor(private authService: AuthService){}
  @Post('register') register(@Body() dto){ return this.authService.register(dto); }
  @Post('login') login(@Body() dto){ return this.authService.login(dto); }
  @UseGuards(JwtAuthGuard) @Get('me') me(@Req() req){ return req.user; }
}
