import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { BaseRepository } from 'src/shared/infrastructure/data/repositories/base.repository';
import { Attachment } from 'src/attachments/domain/models/attachment.model';

@Injectable()
export class AttachmentRepository extends BaseRepository<Attachment, number> {
  constructor(dataSource: DataSource) {
    super(dataSource, AttachmentRepository);
  }
}
