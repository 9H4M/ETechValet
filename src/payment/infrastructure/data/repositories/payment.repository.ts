import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { BaseRepository } from 'src/shared/infrastructure/data/repositories/base.repository';
import { Payment } from 'src/payment/domain/models/payment.model';

@Injectable()
export class PaymentRepository extends BaseRepository<Payment, number> {
  constructor(dataSource: DataSource) {
    super(dataSource, Payment);
  }
}
