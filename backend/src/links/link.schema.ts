import { Schema } from 'mongoose';
export const LinkSchema = new Schema({ owner:{type:Schema.Types.ObjectId, ref:'User'}, originalUrl:String, shortId:String, priceCents:Number, perClickCents:Number, clicksCount:{type:Number, default:0}, active:{type:Boolean, default:true}, createdAt:{type:Date, default:Date.now} });
