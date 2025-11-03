import { BaseModel } from "../../../shared/domain/models/base-model";
import { Column, CreateDateColumn, Entity, ManyToMany, OneToMany, UpdateDateColumn } from "typeorm";
import { UserClaim } from "./user-claim.model";
import { Exclude } from "class-transformer";
import { Role } from "src/roles/domain/models/role.model";
import { Ticket } from "src/tickets/domain/models/ticket.model";

@Entity()
export class User extends BaseModel<number> {
    @Column({ unique: true })
    email: string;

    @Column({ unique: true })
    userName: string;

    @Column()
    @Exclude()
    passwordHash: string;

    @Column({ default: false })
    emailConfirmed: boolean;

    @Column({ nullable: true })
    @Exclude()
    securityStamp: string;

    @Column({ nullable: true })
    phoneNumber: string;

    @Column({ default: false })
    phoneNumberConfirmed: boolean;

    @Column({ default: false })
    twoFactorEnabled: boolean;

    @Column({ type: 'timestamp', nullable: true })
    lockoutEnd: Date;

    @Column({ default: true })
    lockoutEnabled: boolean;

    @Column({ default: 0 })
    accessFailedCount: number;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @ManyToMany(() => Role, role => role.users)
    roles: Role[];

    @OneToMany(() => Ticket, ticket => ticket.user)
    tickets: Ticket[]


    @OneToMany(() => UserClaim, userClaim => userClaim.user)
    userClaims: UserClaim[];
}