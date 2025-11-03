import { BaseModel } from "src/shared/domain/models/base-model";
import { Column, Entity, ManyToOne, OneToMany } from "typeorm";
import { GateType } from "../enums/gate-type.enum";
import { Site } from "src/sites/domain/models/site.model";
import { Payment } from "src/payment/domain/models/payment.model";
import { Transaction } from "src/transactions/domain/models/transaction.model";

@Entity('gates')
export class Gate extends BaseModel<number> {
    @Column()
    name: string;

    @Column({
        type: 'enum',
        enum: GateType,
    })
    type: GateType;

    @Column()
    City: string

    @Column()
    Address: String

    @ManyToOne(() => Site, site => site.gates)
    site: Site

    @OneToMany(() => Payment, payment => payment.gate)
    payments: Payment[] // Per Client Type

    @OneToMany(() => Transaction, transaction => transaction.gate)
    transactions: Transaction[]

    @Column({ default: true })
    active: boolean
}