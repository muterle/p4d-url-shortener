import { Schema } from 'mongoose';
export const UserSchema = new Schema({ email:{type:String, required:true, unique:true}, passwordHash:{type:String, required:true}, name:String, role:{type:String, enum:['admin','user'], default:'user'}, balanceCents:{type:Number, default:0}, createdAt:{type:Date, default:Date.now} });
