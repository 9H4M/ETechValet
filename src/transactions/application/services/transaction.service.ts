import { Injectable } from '@nestjs/common';
import { TransactionDto } from '../dtos/transaction.dto';
import { BaseService } from 'src/shared/application/services/base.service';
import { Transaction } from 'src/transactions/domain/models/transaction.model';
import { TransactionRepository } from 'src/transactions/infrastructure/data/repositories/transaction.repository';
import { ResultDto } from 'src/shared/application/dtos/result.dto';
import { TicketType } from 'src/tickets/domain/enums/ticket-type.enum';
import { TicketStatus } from 'src/tickets/domain/enums/ticket-status.enum';
import { BaseSpecification } from 'src/shared/infrastructure/data/specifications/base-specification';

@Injectable()
export class TransactionService extends BaseService<
    TransactionDto,
    Transaction,
    string
> {
    constructor(protected readonly transactionRepository: TransactionRepository) {
        super(transactionRepository, ['tickets', 'tickets.attachments', 'gate']);
    }

    async create(
        createTransactionDto: TransactionDto,
    ): Promise<ResultDto<TransactionDto>> {
        return this.executeServiceCall(
            `Create Transaction`,
            async () => {
                // Map DTO to Transaction entity
                let transaction = this.map(createTransactionDto, Transaction);
                transaction.pickupTicket.type = TicketType.PICKUP;
                transaction.pickupTicket.status = TicketStatus.PENDING;
                transaction.pickupTicket.transaction = transaction;
                transaction = await this.transactionRepository.createAsync(transaction);
                return createTransactionDto;
            },
        );
    }
    async createRange(
        createEntitiesDtos: TransactionDto[],
        entityClass: new () => Transaction = Transaction,
    ): Promise<ResultDto<boolean>> {
        return this.executeServiceCall(
            `Create multiple Transactions`,
            async () => {
                const transactions = this.mapArray(createEntitiesDtos, entityClass);

                // Add pickup ticket to each transaction
                const transactionsWithTickets = transactions.map(transaction => {
                    // Ensure pickup ticket exists and set its properties
                    if (transaction.pickupTicket) {
                        transaction.pickupTicket.type = TicketType.PICKUP;
                        transaction.pickupTicket.status = TicketStatus.PENDING;
                        transaction.pickupTicket.transaction = transaction;
                    }
                    return transaction;
                });

                const createdEntities = await this.transactionRepository.createRangeAsync(transactionsWithTickets);

                return createdEntities.length == transactions.length;
            },
        );
    }

    // async getAll(entityClass: new () => Transaction, getAllDtoClass: new () => TransactionDto): Promise<ResultDto<TransactionDto[]>> {
    //     return this.executeServiceCall(`Get all ${entityClass.name}`, async () => {

    //         const spec = new BaseSpecification();
    //         // spec.addInclude('gate')
    //         // spec.addInclude('gate.site')
    //         // spec.addInclude('tickets')
    //         // spec.addInclude('tickets.attachments')
    //         const entities = await this.repository.getAllAsync(spec)
    //         return this.mapArray(entities, getAllDtoClass);
    //     })
    // }
    // async getById(id: string, entityClass: new () => Transaction, getDtoClass: new () => TransactionDto): Promise<ResultDto<TransactionDto>> {
    //     return this.executeServiceCall(`Get all ${entityClass.name}`, async () => {

    //         const spec = new BaseSpecification();
    //         spec.addInclude('gate')
    //         spec.addInclude('gate.site')
    //         spec.addInclude('tickets')
    //         spec.addInclude('tickets.attachments')
    //         const entity = await this.repository.getAsync(id, spec)
    //         return this.map(entity, getDtoClass);
    //     })
    // }
}