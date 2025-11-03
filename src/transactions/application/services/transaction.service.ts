import { Injectable } from '@nestjs/common';
import { TransactionDto } from '../dtos/transaction.dto';
import { BaseService } from 'src/shared/application/services/base.service';
import { Transaction } from 'src/transactions/domain/models/transaction.model';
import { TransactionRepository } from 'src/transactions/infrastructure/data/repositories/transaction.repository';
import { ResultDto } from 'src/shared/application/dtos/result.dto';
import { Ticket } from 'src/tickets/domain/models/ticket.model';
import { TicketType } from 'src/tickets/domain/enums/ticket-type.enum';
import { TicketStatus } from 'src/tickets/domain/enums/ticket-status.enum';


@Injectable()
export class TransactionService extends BaseService<
    TransactionDto,
    Transaction,
    string
> {
    constructor(protected readonly transactionRepository: TransactionRepository) {
        super(transactionRepository);
    }
    async create(
        createTransactionDto: TransactionDto,
    ): Promise<ResultDto<TransactionDto>> {
        return this.executeServiceCall(
            `Create Transaction`,
            async () => {
                // Map DTO to Transaction entity
                let transaction = this.map(createTransactionDto, Transaction);
                transaction = await this.transactionRepository.createAsync(transaction);

                const ticket = new Ticket();
                ticket.type = TicketType.PICKUP;
                ticket.status = TicketStatus.PENDING;
                ticket.transaction = transaction
                ticket.notes = createTransactionDto.pickupTicket.notes
                ticket.attachments = createTransactionDto.pickupTicket.attachments
                transaction.pickupTicket = ticket

                return createTransactionDto;
            },
        );
    }
}
