import { Component } from '@angular/core';
declare var Stripe:any;
@Component({ template: `
  <h2>Checkout</h2>
  <input id="amount" placeholder="R$" />
  <div id="card-element"></div>
  <button (click)="pay()">Pay</button>
` })
export class CheckoutComponent{
  stripe:any; card:any;
  ngOnInit(){ this.stripe = (window as any).Stripe('pk_test_123'); const elements = this.stripe.elements(); this.card = elements.create('card'); this.card.mount('#card-element'); }
  async pay(){ const amount = Math.round(Number((document.getElementById('amount') as HTMLInputElement).value || 0) * 100); const res = await fetch('/api/transactions/checkout', { method:'POST', headers:{ 'Content-Type':'application/json', 'Authorization': 'Bearer ' + localStorage.getItem('jwt_token') }, body: JSON.stringify({ amountCents: amount }) }); const j = await res.json(); const clientSecret = j.clientSecret || j.client_secret || j.client_secret; const result = await this.stripe.confirmCardPayment(clientSecret, { payment_method: { card: this.card } }); if(result.error) alert('Error: ' + result.error.message); else alert('Payment confirmed'); }
}
