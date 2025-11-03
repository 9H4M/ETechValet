import {
    Entity,
    Column,
    ManyToOne,
} from 'typeorm';
import { BaseModel } from 'src/shared/domain/models/base-model';
import { Ticket } from 'src/tickets/domain/models/ticket.model';

@Entity('attachment')
export class Attachment extends BaseModel<number> {
    @Column()
    originalName: string;

    @Column()
    filePath: string;

    @Column()
    mimeType: string;

    @Column({ nullable: true })
    size: number;

    @ManyToOne(() => Ticket, ticket => ticket.attachments, {
        onDelete: 'CASCADE',
    })
    ticket: Ticket;
}
