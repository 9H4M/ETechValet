import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AttachmentService } from './application/services/attachment.service';
// Or if you're using entities directly:
import { Attachment } from './domain/models/attachment.model';
import { Ticket } from '../tickets/domain/models/ticket.model';
import { AttachmentRepository } from './infrastructure/data/repositories/attachment.repository';
import { TicketRepository } from 'src/tickets/infrastructure/data/repositories/ticket.repository';

@Module({
    imports: [
        TypeOrmModule.forFeature([Attachment, Ticket]), // Import both entities
    ],
    providers: [
        AttachmentService,
        AttachmentRepository,
        TicketRepository,
    ],
    exports: [AttachmentService, AttachmentRepository],
})
export class AttachmentsModule { }