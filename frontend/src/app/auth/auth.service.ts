import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({ providedIn:'root' })
export class AuthService { tokenKey='jwt_token'; constructor(private http:HttpClient){}
  register(data:any){ return this.http.post('/api/auth/register', data); }
  login(credentials:any){ return this.http.post('/api/auth/login', credentials); }
  saveToken(t:string){ localStorage.setItem(this.tokenKey, t); }
  getToken(){ return localStorage.getItem(this.tokenKey); }
  isLogged(){ return !!this.getToken(); }
}
