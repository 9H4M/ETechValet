import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PartnersModule } from './partners/partners.module';
import { UsersModule } from './users/users.module';
import { RolesModule } from './roles/roles.module';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule } from '@nestjs/config';
import { TicketsModule } from './tickets/ticket.module';
import { TransactionsModule } from './transactions/transaction.module';
import { GatesModule } from './gates/gate.module';
import { SitesModule } from './sites/site.module';
import { PaymentModule } from './payment/payment.module';
import { AttachmentsModule } from './attachments/attachment.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'root',
      database: 'ETechValet',
      autoLoadEntities: true,
      synchronize: true,
      migrationsRun: true
    }),
    PassportModule,
    PartnersModule,
    UsersModule,
    RolesModule,
    TicketsModule,
    TransactionsModule,
    GatesModule,
    SitesModule,
    PaymentModule,
    AttachmentsModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
