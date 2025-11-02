import { BaseRepository } from 'src/shared/infrastructure/data/repositories/base.repository';
import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { Gate } from 'src/gates/domain/models/gate.model';

@Injectable()
export class GateRepository extends BaseRepository<Gate, number> {
  constructor(dataSource: DataSource) {
    super(dataSource, Gate);
  }
}
