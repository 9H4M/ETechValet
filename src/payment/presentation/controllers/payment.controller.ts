import { Controller } from '@nestjs/common';
import { PaymentDto } from 'src/payment/application/dtos/payment.dto';
import { PaymentService } from 'src/payment/application/services/payment.service';
import { Payment } from 'src/payment/domain/models/payment.model';
import { BaseController } from 'src/shared/presentation/controllers/base.controller';

@Controller('api/payments')
export class PaymentController extends BaseController<
    PaymentService,
    PaymentDto,
    Payment,
    number
> {
    constructor(protected readonly paymentService: PaymentService) {
        super(paymentService);
    }
}
