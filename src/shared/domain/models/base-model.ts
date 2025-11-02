import { BaseEntity, PrimaryGeneratedColumn } from "typeorm";

export abstract class BaseModel<TPrimaryKey> extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: TPrimaryKey;
}