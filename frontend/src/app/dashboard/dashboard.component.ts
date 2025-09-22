import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Component({ template: `
  <h2>Dashboard</h2>
  <a href="/checkout">Top-up</a>
  <form (ngSubmit)="create()">
    <input [(ngModel)]="url" name="url" placeholder="URL" />
    <input [(ngModel)]="perClick" name="perClick" placeholder="per click cents" />
    <button type="submit">Create</button>
  </form>
  <ul><li *ngFor="let l of links">{{l.shortId}} -> {{l.originalUrl}} (clicks: {{l.clicksCount}})</li></ul>
` })
export class DashboardComponent implements OnInit{ links:any[]=[]; url=''; perClick=10; constructor(private http:HttpClient){}
  ngOnInit(){ this.load(); }
  load(){ this.http.get('/api/links').subscribe((r:any)=> this.links = r || []); }
  create(){ this.http.post('/api/links', { originalUrl:this.url, perClickCents: Number(this.perClick) }).subscribe(()=> this.load()); }
}
