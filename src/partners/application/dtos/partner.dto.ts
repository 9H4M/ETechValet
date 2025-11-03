import { BaseModelDto } from "src/shared/application/dtos/base-model.dto";

export class PartnerDto extends BaseModelDto<number> {
    name: string;
    partnerId: string;
    sitesNumber: boolean;
    model: string;
    fees: number;
    contactPerson: string;
    phoneNumber: string;
    email: string;
    status: string;
    contract: string;
}
