import { Attachment } from "src/attachments/domain/models/attachment.model";
import { BaseModelDto } from "src/shared/application/dtos/base-model.dto";
import { TicketStatus } from "src/tickets/domain/enums/ticket-status.enum";
import { TicketType } from "src/tickets/domain/enums/ticket-type.enum";
import { User } from "src/users/domain/models/user.model";

export class TicketDto extends BaseModelDto<number> {
    user: User;
    notes: string
    createdAt: Date
    type: TicketType
    status: TicketStatus
    attachments: Attachment[]
}