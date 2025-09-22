import { Component } from '@angular/core';
import { AuthService } from './auth.service';
@Component({ template: `
  <h2>Login</h2>
  <form (ngSubmit)="submit()">
    <input [(ngModel)]="email" name="email" placeholder="email" />
    <input [(ngModel)]="password" name="password" type="password" placeholder="senha" />
    <button type="submit">Login</button>
  </form>
` })
export class LoginComponent{ email=''; password=''; constructor(private auth:AuthService){}
  submit(){ this.auth.login({ email:this.email, password:this.password }).subscribe((r:any)=>{ this.auth.saveToken(r.access_token); window.location.href='/'; }); }
}
