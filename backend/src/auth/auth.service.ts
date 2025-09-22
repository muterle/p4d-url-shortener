import * as bcrypt from 'bcrypt';
import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
@Injectable()
export class AuthService{
  constructor(private jwtService: JwtService, private userModel:any){}
  async register(dto){ const hash = await bcrypt.hash(dto.password,10); const u = await this.userModel.create({ email: dto.email, name: dto.name, passwordHash: hash }); return { id: u._id, email: u.email, name: u.name }; }
  async login(dto){ const u = await this.userModel.findOne({ email: dto.email }); if(!u) throw new Error('Invalid'); const ok = await bcrypt.compare(dto.password, u.passwordHash); if(!ok) throw new Error('Invalid'); return { access_token: this.jwtService.sign({ sub: u._id, email: u.email, role: u.role }) }; }
}
