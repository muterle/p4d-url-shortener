import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './auth/login.component';
import { RegisterComponent } from './auth/register.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { CheckoutComponent } from './payments/checkout.component';
const routes: Routes = [ { path: 'login', component: LoginComponent }, { path: 'register', component: RegisterComponent }, { path: '', component: DashboardComponent }, { path: 'checkout', component: CheckoutComponent } ];
@NgModule({ imports:[RouterModule.forRoot(routes)], exports:[RouterModule] })
export class AppRoutingModule {}
