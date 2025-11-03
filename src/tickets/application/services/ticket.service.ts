import { Injectable } from '@nestjs/common';
import { BaseService } from 'src/shared/application/services/base.service';
import { TicketDto } from '../dtos/ticket.dto';
import { Ticket } from 'src/tickets/domain/models/ticket.model';
import { TicketRepository } from 'src/tickets/infrastructure/data/repositories/ticket.repository';


@Injectable()
export class TicketService extends BaseService<
    TicketDto,
    Ticket,
    number
> {
    constructor(protected readonly ticketRepository: TicketRepository) {
        super(ticketRepository);
    }
}
