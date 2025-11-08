import { Gate } from "src/gates/domain/models/gate.model";
import { BaseModel } from "src/shared/domain/models/base-model";
import { Transaction } from "src/transactions/domain/models/transaction.model";
import { Column, Entity, OneToMany } from "typeorm";

@Entity('site')
export class Site extends BaseModel<number> {
    @Column()
    name: string;

    get numberOfGates(): number {
        return this.gates?.length || 0;
    }
    @Column()
    city: string

    @Column()
    address: string

    @OneToMany(() => Gate, gate => gate.site)
    gates: Gate[]

    @OneToMany(() => Transaction, transaction => transaction.site)
    transactions: Transaction[]

    @Column({ default: true })
    active: boolean
}