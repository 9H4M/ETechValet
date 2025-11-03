import { GateDto } from "src/gates/application/dtos/gate.dto";
import { CustomerType } from "src/payment/domain/enum/customer-type.enum";
import { BaseModelDto } from "src/shared/application/dtos/base-model.dto";
import { SiteDto } from "src/sites/application/dtos/site.dto";
import { TicketDto } from "src/tickets/application/dtos/ticket.dto";

export class TransactionDto extends BaseModelDto<string> {
    gate: GateDto
    tickets: TicketDto[]
    pickupTicket: TicketDto
    recallTicket: TicketDto
    clientName: string
    clientNumber: number
    site: SiteDto
    vehicleColor: string
    vehicleBrand: string
    vehicleNumber: string
    createdAt: Date
    updateAt: Date
}