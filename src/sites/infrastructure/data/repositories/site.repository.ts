// src/modules/partners/infrastructure/repositories/partner.repository.ts
import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { BaseRepository } from 'src/shared/infrastructure/data/repositories/base.repository';
import { Site } from 'src/sites/domain/models/site.model';

@Injectable()
export class SiteRepository extends BaseRepository<Site, number> {
  constructor(dataSource: DataSource) {
    super(dataSource, Site);
  }
}
