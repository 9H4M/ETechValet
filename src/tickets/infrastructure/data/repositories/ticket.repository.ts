import { BaseRepository } from 'src/shared/infrastructure/data/repositories/base.repository';
import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { Ticket } from 'src/tickets/domain/models/ticket.model';

@Injectable()
export class TicketRepository extends BaseRepository<Ticket, number> {
  constructor(dataSource: DataSource) {
    super(dataSource, Ticket);
  }
}
