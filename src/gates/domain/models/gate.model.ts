import { GateType } from "../enums/gate-type.enum";
import { Site } from "src/sites/domain/models/site.model";
import { BaseModel } from "src/shared/domain/models/base-model";
import { Payment } from "src/payment/domain/models/payment.model";
import { Column, Entity, ManyToOne, OneToMany, Unique } from "typeorm";
import { Transaction } from "src/transactions/domain/models/transaction.model";

@Entity('gate')
@Unique("UQ_site_name", ['site', 'name'])
export class Gate extends BaseModel<number> {
    @Column()
    name: string;

    @Column({
        type: 'enum',
        enum: GateType,
    })
    type: GateType;

    @ManyToOne(() => Site, site => site.gates, { "nullable": false })
    site: Site

    @OneToMany(() => Payment, payment => payment.gate)
    payments: Payment[] // Per Client Type

    @OneToMany(() => Transaction, transaction => transaction.gate)
    transactions: Transaction[]

    @Column({ default: true })
    active: boolean
}