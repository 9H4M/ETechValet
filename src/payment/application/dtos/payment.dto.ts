import { GateDto } from "src/gates/application/dtos/gate.dto";
import { Gate } from "src/gates/domain/models/gate.model";
import { CustomerType } from "src/payment/domain/enum/customer-type.enum";
import { BaseModelDto } from "src/shared/application/dtos/base-model.dto";

export class PaymentDto extends BaseModelDto<number> {
    gate: GateDto
    customerType: CustomerType
    freeHours: number
    hourlyRate: number
    dailyRate: number
    active: boolean
}