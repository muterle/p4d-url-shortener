import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './auth/login.component';
import { RegisterComponent } from './auth/register.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { CreateLinkComponent } from './links/create-link.component';
import { CheckoutComponent } from './payments/checkout.component';
import { AuthInterceptor } from './core/auth.interceptor';
@NgModule({ declarations:[AppComponent, LoginComponent, RegisterComponent, DashboardComponent, CreateLinkComponent, CheckoutComponent], imports:[BrowserModule, HttpClientModule, FormsModule, AppRoutingModule], providers:[ { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true } ], bootstrap:[AppComponent] })
export class AppModule {}
