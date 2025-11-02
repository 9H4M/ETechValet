import { Injectable } from '@nestjs/common';
import { BaseService } from 'src/shared/application/services/base.service';
import { PaymentDto } from '../dtos/payment.dto';
import { Payment } from 'src/payment/domain/models/payment.model';
import { PaymentRepository } from 'src/payment/infrastructure/data/repositories/payment.repository';


@Injectable()
export class PaymentService extends BaseService<
    PaymentDto,
    Payment,
    number
> {
    constructor(protected readonly paymentRepository: PaymentRepository) {
        super(paymentRepository);
    }
}
