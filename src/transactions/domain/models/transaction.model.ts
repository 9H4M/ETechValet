import { Gate } from "src/gates/domain/models/gate.model";
import { BaseModel } from "src/shared/domain/models/base-model";
import { Site } from "src/sites/domain/models/site.model";
import { Ticket } from "src/tickets/domain/models/ticket.model";
import { Column, CreateDateColumn, Entity, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity('transactions')
export class Transaction extends BaseModel<string> {

    @PrimaryGeneratedColumn('uuid')
    declare id: string;

    @Column()
    clientName?: string;

    @Column()
    clientNumber: string

    @ManyToOne(() => Gate, gate => gate.transactions)
    gate: Gate

    @ManyToOne(() => Site, site => site.transactions)
    site: Site;

    @OneToMany(() => Ticket, ticket => ticket.transaction, {
        cascade: true,
        eager: false // Don't eager load all tickets by default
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

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}