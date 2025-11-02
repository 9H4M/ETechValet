import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Site } from './domain/models/site.model';
import { SiteRepository } from './infrastructure/data/repositories/site.repository';
import { SiteService } from './application/services/site.service';
import { SiteController } from './presentation/controllers/site.controller';

@Module({
    imports: [TypeOrmModule.forFeature([Site])],
    controllers: [SiteController],
    providers: [
        SiteRepository,
        SiteService
    ]
})
export class SitesModule { }
