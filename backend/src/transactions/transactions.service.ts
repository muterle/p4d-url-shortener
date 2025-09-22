import Stripe from 'stripe';
import { Injectable } from '@nestjs/common';
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY||'', { apiVersion: '2022-11-15' });
@Injectable()
export class TransactionsService{
  constructor(private txModel:any, private userModel:any){}
  async createTopupIntent(userId, amountCents){ const intent = await stripe.paymentIntents.create({ amount: amountCents, currency: 'brl' }); await this.txModel.create({ user: userId, type:'topup', amountCents, status:'pending', reference: intent.id }); return intent; }
  async handlePaymentSucceeded(paymentIntentId){ const tx = await this.txModel.findOne({ reference: paymentIntentId }); if(!tx) return null; tx.status='paid'; await tx.save(); const user = await this.userModel.findById(tx.user); if(user){ user.balanceCents = (user.balanceCents||0) + tx.amountCents; await user.save(); } return tx; }
}
