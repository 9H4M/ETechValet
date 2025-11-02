import { Controller } from '@nestjs/common';
import { GateDto } from 'src/gates/application/dtos/gate.dto';
import { GateService } from 'src/gates/application/services/gate.service';
import { Gate } from 'src/gates/domain/models/gate.model';
import { BaseController } from 'src/shared/presentation/controllers/base.controller';

@Controller('api/gates')
export class GateController extends BaseController<
    GateService,
    GateDto,
    Gate,
    number
> {
    constructor(protected readonly gateService: GateService) {
        super(gateService);
    }
}
