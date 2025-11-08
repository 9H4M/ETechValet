import { Injectable } from '@nestjs/common';
import { BaseService } from 'src/shared/application/services/base.service';
import { TicketDto } from '../dtos/ticket.dto';
import { Ticket } from 'src/tickets/domain/models/ticket.model';
import { TicketRepository } from 'src/tickets/infrastructure/data/repositories/ticket.repository';
import { AttachmentService } from 'src/attachments/application/services/attachment.service';
import { ResultDto } from 'src/shared/application/dtos/result.dto';
import { AttachmentDto } from 'src/attachments/application/dtos/attachment.dto';


@Injectable()
export class TicketService extends BaseService<
    TicketDto,
    Ticket,
    number
> {
    constructor(
        protected readonly ticketRepository: TicketRepository,
        private readonly attachmentService: AttachmentService
    ) {
        super(ticketRepository, ['transaction', 'user']);
    }
}
