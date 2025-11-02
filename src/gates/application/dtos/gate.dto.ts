import { GateType } from "src/gates/domain/enums/gate-type.enum";
import { BaseModelDto } from "src/shared/application/dtos/base-model.dto";
import { SiteDto } from "src/sites/application/dtos/site.dto";

export class GateDto extends BaseModelDto<number> {
    name: string
    site: SiteDto
    gateType: GateType
    status: boolean
    pricing
}