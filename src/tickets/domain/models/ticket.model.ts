import {
    Column,
    CreateDateColumn,
    ManyToOne,
    OneToMany,
    Entity,
    Unique,
} from 'typeorm';
import { BaseModel } from 'src/shared/domain/models/base-model';
import { User } from 'src/users/domain/models/user.model';
import { TicketType } from '../enums/ticket-type.enum';
import { TicketStatus } from '../enums/ticket-status.enum';
import { Attachment } from 'src/attachments/domain/models/attachment.model';
import { Transaction } from 'src/transactions/domain/models/transaction.model';

@Entity('ticket')
@Unique('UQ_transaction_ticket_type', ['type', 'transaction'])
export class Ticket extends BaseModel<number> {
    @Column({
        type: 'enum',
        enum: TicketStatus,
        default: TicketStatus.PENDING
    })
    status: TicketStatus;

    @Column({
        type: 'enum',
        enum: TicketType,
    })
    type: TicketType;

    @ManyToOne(() => Transaction, transaction => transaction.tickets, {
        onDelete: 'CASCADE',
        nullable: false
    })
    transaction: Transaction;


    @CreateDateColumn()
    createdAt: Date;

    @ManyToOne(() => User, user => user.tickets, {
        eager: true,
        onDelete: 'SET NULL'
    })
    user: User;

    @Column()
    notes?: string

    @OneToMany(() => Attachment, attachment => attachment.ticket, {
        cascade: true,
    })
    attachments: Attachment[]
}