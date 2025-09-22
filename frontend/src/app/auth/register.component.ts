import { Component } from '@angular/core';
import { AuthService } from './auth.service';
@Component({ template:`
  <h2>Register</h2>
  <form (ngSubmit)="submit()">
    <input [(ngModel)]="email" name="email" placeholder="email" />
    <input [(ngModel)]="password" name="password" type="password" placeholder="senha" />
    <button type="submit">Register</button>
  </form>
` })
export class RegisterComponent{ email=''; password=''; constructor(private auth:AuthService){}
  submit(){ this.auth.register({ email:this.email, password:this.password, name:this.email }).subscribe(()=>{ alert('registered'); window.location.href='/login'; }); }
}
