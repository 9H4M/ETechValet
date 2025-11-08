import { Gate } from "src/gates/domain/models/gate.model";
import { BaseModel } from "src/shared/domain/models/base-model";
import { Site } from "src/sites/domain/models/site.model";
import { Ticket } from "src/tickets/domain/models/ticket.model";
import { Column, CreateDateColumn, Entity, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { PaymentType } from "../enum/payment-type.enum";
import { TicketStatus } from "src/tickets/domain/enums/ticket-status.enum";

@Entity('transaction')
export class Transaction extends BaseModel<string> {

    @PrimaryGeneratedColumn('uuid')
    declare id: string;

    @Column()
    clientName?: string;

    @Column()
    clientNumber: string

    get active(): boolean {
        return this.pickupTicket.status != TicketStatus.CANCELLED && this.recallTicket.status in [TicketStatus.PENDING, TicketStatus.IN_PROGRESS]
    }

    @ManyToOne(() => Gate, gate => gate.transactions, { eager: true })
    gate: Gate

    @ManyToOne(() => Site, site => site.transactions)
    site: Site;

    @OneToMany(() => Ticket, ticket => ticket.transaction, {
        cascade: true,
        eager: true
    })
    tickets: Ticket[];

    @OneToOne(() => Ticket, {
        eager: true,
        cascade: true,
        onDelete: 'CASCADE'
    })
    pickupTicket: Ticket;

    @OneToOne(() => Ticket, {
        eager: true,
        cascade: true,
        onDelete: 'CASCADE'
    })
    recallTicket: Ticket;

    @Column()
    vehicleNumber: string

    @Column()
    vehicleBrand: string

    @Column()
    vehicleColor: string

    @Column({ nullable: true })
    paymentType: PaymentType

    @Column({ nullable: true })
    amount: number

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}