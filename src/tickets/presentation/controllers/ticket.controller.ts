import { Controller } from '@nestjs/common';
import { BaseController } from 'src/shared/presentation/controllers/base.controller';
import { TicketDto } from 'src/tickets/application/dtos/ticket.dto';
import { TicketService } from 'src/tickets/application/services/ticket.service';
import { Ticket } from 'src/tickets/domain/models/ticket.model';

@Controller('api/tickets')
export class TicketController extends BaseController<
    TicketService,
    TicketDto,
    Ticket,
    number
> {
    constructor(protected readonly ticketService: TicketService) {
        super(ticketService);
    }
}
