import { Controller, Post, Body, UseGuards, Req, Get, Param, Res } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt.guard';
@Controller('links')
export class LinksController{ constructor(private linksService:any){}
  @UseGuards(JwtAuthGuard) @Post() create(@Req() req,@Body() dto:any){ return this.linksService.createLink(req.user.id, dto.originalUrl, dto.perClickCents); }
  @UseGuards(JwtAuthGuard) @Get() list(@Req() req){ return this.linksService.findByOwner(req.user.id); }
  @Get('/r/:shortId') redirect(@Param('shortId') shortId:string,@Res() res,@Req() req){ return this.linksService.registerClickAndCharge(shortId, req).then(l=>res.redirect(l.originalUrl)); }
}
