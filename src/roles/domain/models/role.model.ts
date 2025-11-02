import { BaseModel } from '../../../shared/domain/models/base-model';
import { Entity, Column, OneToMany, ManyToMany } from 'typeorm';
import { RoleClaim } from './role-claim.model';
import { User } from 'src/users/domain/models/user.model';

@Entity()
export class Role extends BaseModel<number> {
    @Column({ unique: true })
    name: string;

    @Column()
    normalizedName: string;

    @ManyToMany(() => User, user => user.roles)
    users: User[];

    @OneToMany(() => RoleClaim, roleClaim => roleClaim.role)
    roleClaims: RoleClaim[];
}
