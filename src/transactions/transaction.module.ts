import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Transaction } from './domain/models/transaction.model';
import { TransactionController } from './presentation/controllers/transaction.controller';
import { TransactionRepository } from './infrastructure/data/repositories/transaction.repository';
import { TransactionService } from './application/services/transaction.service';

@Module({
    imports: [TypeOrmModule.forFeature([Transaction])],
    controllers: [TransactionController],
    providers: [
        TransactionRepository,
        TransactionService
    ]
})
export class TransactionsModule { }
