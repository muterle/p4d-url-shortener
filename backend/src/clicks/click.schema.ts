import { Schema } from 'mongoose';
export const ClickSchema = new Schema({ link:{ type: Schema.Types.ObjectId, ref: 'Link', required: true }, ip: String, userAgent: String, referer: String, createdAt:{ type: Date, default: Date.now } });
