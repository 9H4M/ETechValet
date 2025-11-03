import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TicketService } from './application/services/ticket.service';
import { TicketController } from './presentation/controllers/ticket.controller';
import { Ticket } from './domain/models/ticket.model';
import { TicketRepository } from './infrastructure/data/repositories/ticket.repository';

@Module({
    imports: [TypeOrmModule.forFeature([Ticket])],
    controllers: [TicketController],
    providers: [
        TicketRepository,
        TicketService
    ]
})
export class TicketsModule { }
