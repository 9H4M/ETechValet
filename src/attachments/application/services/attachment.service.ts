import { Injectable, BadRequestException } from '@nestjs/common';
import { createWriteStream, existsSync, mkdirSync } from 'fs';
import { join, extname } from 'path';
import { v4 as uuidv4 } from 'uuid';
import { BaseService } from 'src/shared/application/services/base.service';
import { AttachmentDto } from '../dtos/attachment.dto';
import { Attachment } from 'src/attachments/domain/models/attachment.model';
import { TicketRepository } from 'src/tickets/infrastructure/data/repositories/ticket.repository';
import { ResultDto } from 'src/shared/application/dtos/result.dto';
import { Ticket } from 'src/tickets/domain/models/ticket.model';
import { AttachmentRepository } from 'src/attachments/infrastructure/data/repositories/attachment.repository';

@Injectable()
export class AttachmentService extends BaseService<AttachmentDto, Attachment, number> {
    private readonly uploadDir = join(__dirname, '..', '..', '..', 'uploads');

    constructor(
        protected readonly attachmentRepository: AttachmentRepository,
        protected readonly ticketRepository: TicketRepository,
    ) {
        super(attachmentRepository);

        // Ensure upload directory exists
        if (!existsSync(this.uploadDir)) {
            mkdirSync(this.uploadDir, { recursive: true });
        }
    }

    async create(createAttachmentDto: AttachmentDto): Promise<ResultDto<AttachmentDto>> {
        return this.executeServiceCall('Create Attachment', async () => {
            const { file, ticketId } = createAttachmentDto;

            if (!file) throw new BadRequestException('File is required.');
            if (!ticketId) throw new BadRequestException('Ticket ID is required.');

            // Fetch the ticket entity
            const ticket: Ticket = await this.ticketRepository.getAsync(ticketId);
            if (!ticket) throw new BadRequestException(`Ticket with ID ${ticketId} not found.`);

            // Generate unique filename and save file
            const uniqueName = uuidv4() + extname(file.originalname);
            const savePath = join(this.uploadDir, uniqueName);

            const writeStream = createWriteStream(savePath);
            writeStream.write(file.buffer);
            writeStream.end();

            // Create attachment entity
            const attachment = this.attachmentRepository.createAsync({
                originalName: file.originalname,
                filePath: `uploads/${uniqueName}`,
                mimeType: file.mimetype,
                size: file.size,
                ticket,
            });

            const saved = await attachment;

            // Map to DTO
            const attachmentDto: AttachmentDto = this.map(saved, AttachmentDto);
            attachmentDto.ticketId = ticket.id;

            return attachmentDto;
        });
    }

    async createRange(createAttachmentDtos: AttachmentDto[]): Promise<ResultDto<boolean>> {
        return this.executeServiceCall('Create multiple attachments', async () => {
            if (!createAttachmentDtos || createAttachmentDtos.length === 0) {
                throw new BadRequestException('No attachments provided');
            }

            const attachments: Attachment[] = [];

            for (const dto of createAttachmentDtos) {
                if (!dto.file) throw new BadRequestException('Each attachment must have a file');
                if (!dto.ticketId) throw new BadRequestException('Ticket ID is required for each attachment');

                // Fetch the ticket entity
                const ticket: Ticket = await this.ticketRepository.getAsync(dto.ticketId);
                if (!ticket) throw new BadRequestException(`Ticket with ID ${dto.ticketId} not found`);

                // Save file to disk and await completion
                const uniqueName = uuidv4() + extname(dto.file.originalname);
                const savePath = join(this.uploadDir, uniqueName);

                await new Promise<void>((resolve, reject) => {
                    const writeStream = createWriteStream(savePath);
                    writeStream.write(dto.file?.buffer, (err) => {
                        if (err) reject(err);
                        else resolve();
                    });
                    writeStream.end();
                });

                // Create Attachment entity
                const attachmentEntity = new Attachment();
                attachmentEntity.originalName = dto.file.originalname;
                attachmentEntity.filePath = `uploads/${uniqueName}`;
                attachmentEntity.mimeType = dto.file.mimetype;
                attachmentEntity.size = dto.file.size;
                attachmentEntity.ticket = ticket;

                attachments.push(attachmentEntity);
            }

            // Save all attachments at once
            const savedAttachments = await this.attachmentRepository.createRangeAsync(attachments);

            // Return boolean indicating success
            return savedAttachments.length === attachments.length;
        });
    }

    /**
     * Get all attachments for a specific ticket
     */
    async findByTicketId(ticketId: number): Promise<AttachmentDto[]> {
        const attachments = await this.attachmentRepository.getAllFilteredAsync({ ticketId });
        return this.mapArray(attachments, AttachmentDto);
    }
}
