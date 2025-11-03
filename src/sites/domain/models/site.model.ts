import { Gate } from "src/gates/domain/models/gate.model";
import { BaseModel } from "src/shared/domain/models/base-model";
import { Transaction } from "src/transactions/domain/models/transaction.model";
import { Column, Entity, OneToMany } from "typeorm";

@Entity('sites')
export class Site extends BaseModel<number> {
    @Column()
    name: string;

    @Column({ type: "int" })
    numberOfGates: number;

    @Column()
    City: string

    @Column()
    Address: String

    @OneToMany(() => Gate, gate => gate.site)
    gates: Gate[]

    @OneToMany(() => Transaction, transaction => transaction.site)
    transactions: Transaction[]

    @Column()
    active: boolean
}