import { Controller } from '@nestjs/common';
import { Transaction } from 'src/transactions/domain/models/transaction.model';
import { TransactionDto } from 'src/transactions/application/dtos/transaction.dto';
import { BaseController } from 'src/shared/presentation/controllers/base.controller';
import { TransactionService } from 'src/transactions/application/services/transaction.service';

@Controller('api/transactions')
export class TransactionController extends BaseController<
    TransactionService,
    TransactionDto,
    Transaction,
    string
> {
    constructor(protected readonly transactionService: TransactionService) {
        super(transactionService);
    }
}
