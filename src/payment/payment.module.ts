import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Payment } from './domain/models/payment.model';
import { PaymentController } from './presentation/controllers/payment.controller';
import { PaymentRepository } from './infrastructure/data/repositories/payment.repository';
import { PaymentService } from './application/services/payment.service';

@Module({
    imports: [TypeOrmModule.forFeature([Payment])],
    controllers: [PaymentController],
    providers: [
        PaymentRepository,
        PaymentService
    ]
})
export class PaymentModule { }
