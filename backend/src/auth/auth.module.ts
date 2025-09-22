import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UserSchema } from './user.schema';
@Module({ imports:[MongooseModule.forFeature([{ name: 'User', schema: UserSchema }]), JwtModule.register({ secret: process.env.JWT_SECRET || 'changeme', signOptions: { expiresIn: '7d' } })], controllers:[AuthController], providers:[AuthService], exports:[AuthService] })
export class AuthModule{}
