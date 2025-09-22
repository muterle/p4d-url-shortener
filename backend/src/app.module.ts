import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { LinksModule } from './links/links.module';
import { TransactionsModule } from './transactions/transactions.module';
import { BillingModule } from './billing/billing.module';
import { WorkerModule } from './worker/worker.module';
import { ClicksModule } from './clicks/clicks.module';
@Module({ imports:[ConfigModule.forRoot({isGlobal:true}), MongooseModule.forRoot(process.env.MONGO_URI||'mongodb://localhost:27017/shortener'), AuthModule, LinksModule, TransactionsModule, BillingModule, WorkerModule, ClicksModule] })
export class AppModule{}
