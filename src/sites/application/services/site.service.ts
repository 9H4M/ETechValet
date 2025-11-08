// src/modules/partners/application/services/partner.service.ts
import { Injectable } from '@nestjs/common';
import { BaseService } from 'src/shared/application/services/base.service';
import { Site } from 'src/sites/domain/models/site.model';
import { SiteDto } from '../dtos/site.dto';
import { SiteRepository } from 'src/sites/infrastructure/data/repositories/site.repository';


@Injectable()
export class SiteService extends BaseService<
    SiteDto,
    Site,
    number
> {
    constructor(protected readonly siteRepository: SiteRepository) {
        super(siteRepository, ['gates']);
    }
}
