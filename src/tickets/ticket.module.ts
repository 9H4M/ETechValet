import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TicketService } from './application/services/ticket.service';
import { TicketController } from './presentation/controllers/ticket.controller';
import { Ticket } from './domain/models/ticket.model';
import { TicketRepository } from './infrastructure/data/repositories/ticket.repository';
import { AttachmentService } from 'src/attachments/application/services/attachment.service';
import { AttachmentRepository } from 'src/attachments/infrastructure/data/repositories/attachment.repository';

@Module({
    imports: [TypeOrmModule.forFeature([Ticket])],
    controllers: [TicketController],
    providers: [
        TicketRepository,
        TicketService,
        AttachmentService,
        AttachmentRepository
    ]
})
export class TicketsModule { }
