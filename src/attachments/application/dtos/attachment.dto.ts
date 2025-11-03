import { BaseModelDto } from "src/shared/application/dtos/base-model.dto";
import { TicketDto } from "src/tickets/application/dtos/ticket.dto";

export class AttachmentDto extends BaseModelDto<number> {
    originalName: string;
    filePath: string;
    mimeType: string;
    size: number;
    ticketId: number;
    ticket?: TicketDto;
    file?: Express.Multer.File;
}