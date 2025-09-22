import Stripe from 'stripe';
import { Request } from 'express';
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY||'', { apiVersion: '2022-11-15' });
export class BillingController{ constructor(private txService:any){}
  async webhook(req:Request, sig:string){ try{ const event = stripe.webhooks.constructEvent((req as any).rawBody, sig, process.env.WEBHOOK_SECRET||''); if(event.type === 'payment_intent.succeeded'){ const pi = event.data.object as Stripe.PaymentIntent; await this.txService.handlePaymentSucceeded(pi.id); } return { received:true }; }catch(e){ return { received:false, error: e.message }; } }
}
