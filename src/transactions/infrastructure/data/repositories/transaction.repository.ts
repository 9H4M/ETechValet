import { DataSource } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { Transaction } from 'src/transactions/domain/models/transaction.model';
import { BaseRepository } from 'src/shared/infrastructure/data/repositories/base.repository';

@Injectable()
export class TransactionRepository extends BaseRepository<Transaction, string> {
  constructor(dataSource: DataSource) {
    super(dataSource, Transaction);
  }
}
