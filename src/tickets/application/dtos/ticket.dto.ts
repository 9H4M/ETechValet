import {
    IsEnum,
    IsNotEmpty,
    IsOptional,
    IsString,
    ValidateNested,
    IsDate,
    IsArray,
} from 'class-validator';
import {
    Type,
    Transform,
    Expose,
} from 'class-transformer';
import { Attachment } from 'src/attachments/domain/models/attachment.model';
import { BaseModelDto } from 'src/shared/application/dtos/base-model.dto';
import { TicketStatus } from 'src/tickets/domain/enums/ticket-status.enum';
import { TicketType } from 'src/tickets/domain/enums/ticket-type.enum';
import { User } from 'src/users/domain/models/user.model';
import { AttachmentDto } from 'src/attachments/application/dtos/attachment.dto';
import { Transaction } from 'src/transactions/domain/models/transaction.model';

export class TicketDto extends BaseModelDto<number> {
    @Expose()
    @ValidateNested()
    @Type(() => User)
    user: User;

    @Type(() => Transaction)
    transaction: Transaction

    @Expose()
    @IsString()
    notes: string;

    @Expose()
    @IsDate()
    @Type(() => Date)
    createdAt: Date;

    @Expose()
    @IsEnum(TicketType)
    type: TicketType;

    @Expose()
    @IsEnum(TicketStatus)
    status: TicketStatus;

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => Attachment)
    attachments: AttachmentDto[];
}