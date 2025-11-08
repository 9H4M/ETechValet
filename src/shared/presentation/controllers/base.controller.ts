import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Post,
    Put,
    UseGuards
} from '@nestjs/common';
import { ResultDto } from '../../application/dtos/result.dto';
import { PaginatedModelDto } from '../../application/dtos/paginated.model.dto';
import { BaseService } from '../../application/services/base.service';
import { BaseModelDto } from 'src/shared/application/dtos/base-model.dto';
import { BaseModel } from 'src/shared/domain/models/base-model';
import { JwtAuthGuard } from 'src/users/presentation/guards/jwt-auth.guard';

@Controller()
// @UseGuards(JwtAuthGuard)
export abstract class BaseController<
    TService extends BaseService<
        TEntityDto,
        TEntity,
        TPrimaryKey
    >,
    TEntityDto extends BaseModelDto<TPrimaryKey>,
    TEntity extends BaseModel<TPrimaryKey>,
    TPrimaryKey extends number | string
> {
    constructor(protected readonly service: TService) { }

    @Post('create')
    async create(@Body() createEntityDto: TEntityDto): Promise<ResultDto<TEntityDto>> {
        return this.service.create(createEntityDto, Object as any);
    }

    @Post('create-range')
    async createRange(@Body() createEntitiesDtos: TEntityDto[]): Promise<ResultDto<boolean>> {
        return this.service.createRange(createEntitiesDtos, Object as any);
    }

    @Get('get/:id')
    async get(@Param('id') id: TPrimaryKey): Promise<ResultDto<TEntityDto>> {
        return this.service.getById(id, Object as any, Object as any);
    }

    @Get('get-all')
    async getAll(): Promise<ResultDto<TEntityDto[]>> {
        return this.service.getAll(Object as any, Object as any);
    }

    @Post('get-all-paginated')
    async getAllPaginated(
        @Body() paginatedModelDto: PaginatedModelDto,
    ): Promise<ResultDto<TEntityDto[]>> {
        return this.service.getAllPaginated(paginatedModelDto, Object as any, Object as any);
    }

    @Put('update')
    async update(@Body() updateEntityDto: TEntityDto): Promise<ResultDto<TEntityDto>> {
        return this.service.update(updateEntityDto, Object as any);
    }

    @Put('update-range')
    async updateRange(
        @Body() updateEntitiesDtos: TEntityDto[],
    ): Promise<ResultDto<boolean>> {
        return this.service.updateRange(updateEntitiesDtos, Object as any);
    }

    @Delete('delete/:id')
    async delete(@Param('id') id: TPrimaryKey): Promise<ResultDto<TEntityDto>> {
        return this.service.delete(id, Object as any, Object as any);
    }

    @Delete('delete-range')
    async deleteRange(
        @Body() getAllEntitiesDtos: TEntityDto[],
    ): Promise<ResultDto<void>> {
        return this.service.deleteRange(getAllEntitiesDtos, Object as any);
    }

    protected getCurrentUserId(req: any): number {
        const userId = req.user?.userId;
        if (!userId) {
            throw new Error('User ID not found in request.');
        }
        return Number(userId);
    }
}
