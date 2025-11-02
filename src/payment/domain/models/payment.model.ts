import { Gate } from "src/gates/domain/models/gate.model";
import { BaseModel } from "src/shared/domain/models/base-model";
import { Column, Entity, ManyToOne } from "typeorm";
import { CustomerType } from "../enum/customer-type.enum";

@Entity('payments')
export class Payment extends BaseModel<number> {
    @ManyToOne(() => Gate, gate => gate.payments, { onDelete: 'CASCADE' })
    gate: Gate;

    @Column({
        type: 'enum',
        enum: CustomerType,
    })
    customerType: CustomerType;

    @Column({ type: 'int' })
    freeHours: number

    @Column({ type: 'money' })
    hourlyRate: number;

    @Column({ type: 'money' })
    dailyRate: number;

    @Column()
    active: boolean
}