import { Controller, Post, UseGuards, Req, Body } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt.guard';
export class TransactionsController{ constructor(private txService:any){}
  @UseGuards(JwtAuthGuard) @Post('checkout') async checkout(@Req() req,@Body() body){ const userId = req.user.id; const intent = await this.txService.createTopupIntent(userId, body.amountCents); return { clientSecret: intent.client_secret, id: intent.id }; }
}
