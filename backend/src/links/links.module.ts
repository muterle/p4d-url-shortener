import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { LinksController } from './links.controller';
import { LinksService } from './links.service';
import { LinkSchema } from './link.schema';
import { ClickSchema } from '../clicks/click.schema';
import { TransactionSchema } from '../transactions/transaction.schema';
import { UserSchema } from '../auth/user.schema';
@Module({ imports: [MongooseModule.forFeature([{ name: 'Link', schema: LinkSchema }, { name: 'Click', schema: ClickSchema }, { name: 'Transaction', schema: TransactionSchema }, { name: 'User', schema: UserSchema }])], controllers: [LinksController], providers: [LinksService], exports: [LinksService] })
export class LinksModule {}
