import { Gate } from "src/gates/domain/models/gate.model";
import { BaseModelDto } from "src/shared/application/dtos/base-model.dto";

export class SiteDto extends BaseModelDto<number> {
    name: string
    city: string
    address: string
    gates: Gate[]
    active: boolean
}