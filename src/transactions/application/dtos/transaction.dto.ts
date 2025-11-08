import { Type } from 'class-transformer';
import {
    IsArray,
    IsDate,
    IsInt,
    IsNotEmpty,
    IsOptional,
    IsString,
    ValidateNested,
} from 'class-validator';

import { GateDto } from 'src/gates/application/dtos/gate.dto';
import { BaseModelDto } from 'src/shared/application/dtos/base-model.dto';
import { SiteDto } from 'src/sites/application/dtos/site.dto';
import { TicketDto } from 'src/tickets/application/dtos/ticket.dto';
import { PaymentType } from 'src/transactions/domain/enum/payment-type.enum';

export class TransactionDto extends BaseModelDto<string> {
    @ValidateNested()
    @Type(() => GateDto)
    @IsNotEmpty()
    gate: GateDto;

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => TicketDto)
    tickets: TicketDto[];

    active: boolean

    @ValidateNested()
    @Type(() => TicketDto)
    pickupTicket: TicketDto;

    @ValidateNested()
    @Type(() => TicketDto)
    recallTicket: TicketDto;

    @IsString()
    @IsNotEmpty()
    clientName: string;

    @IsInt()
    @IsNotEmpty()
    clientNumber: number;

    @ValidateNested()
    @Type(() => SiteDto)
    @IsNotEmpty()
    site: SiteDto;

    @IsString()
    @IsNotEmpty()
    vehicleColor: string;

    @IsString()
    @IsNotEmpty()
    vehicleBrand: string;

    @IsString()
    @IsNotEmpty()
    vehicleNumber: string;

    paymentType: PaymentType
    amount: number

    @IsDate()
    @Type(() => Date)
    createdAt: Date;

    @IsDate()
    @Type(() => Date)
    updateAt: Date;
}