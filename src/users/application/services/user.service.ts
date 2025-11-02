import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { BaseService } from "src/shared/application/services/base.service";
import { UserDto } from "../dtos/user.dto";
import { User } from "src/users/domain/models/user.model";
import { UserRepository } from "src/users/infrastructure/data/repositories/user.repository";
import { BaseSpecification } from "src/shared/infrastructure/data/specifications/base-specification";
import { ResultDto } from "src/shared/application/dtos/result.dto";
import { v4 as uuidv4 } from 'uuid';
import { ChangePasswordDto } from "../dtos/change-password.dto";
import { RoleRepository } from "src/roles/infrastructure/data/repositories/role.repository";
import { RefreshToken } from "src/users/domain/models/refresh-token.model";
import { Role } from "src/roles/domain/models/role.model";
import { RefreshTokenRepository } from "src/users/infrastructure/data/repositories/refresh-token.repository";
import { LoginDto } from "../dtos/login.dto";
import { CreateUserDto } from "../dtos/create-user.dto";

@Injectable()
export class UserService extends BaseService<
    CreateUserDto,
    UserDto,
    UserDto,
    UserDto,
    User,
    number> {
    constructor(
        protected readonly userRepository: UserRepository,
        private readonly roleRepository: RoleRepository,
        private readonly refreshTokenRepository: RefreshTokenRepository,
        private jwtService: JwtService
    ) {
        super(userRepository);
    }

    override async create(userDto: CreateUserDto): Promise<ResultDto<CreateUserDto>> {
        return this.executeServiceCall(
            `Create User`,
            async () => {
                const emailSpec = new BaseSpecification();
                emailSpec.addCriteria(`email = '${userDto.email}'`);
                const usersByEmail = await this.userRepository.getAllAsync(emailSpec);

                const usernameSpec = new BaseSpecification();
                usernameSpec.addCriteria(`userName = '${userDto.userName}'`);
                const usersByUsername = await this.userRepository.getAllAsync(usernameSpec);

                if (usersByEmail.length > 0 || usersByUsername.length > 0) {
                    throw new ConflictException('User already exists');
                }

                const user = this.map(userDto, User);
                user.passwordHash = await bcrypt.hash(userDto.password, 10);
                user.securityStamp = uuidv4();

                // Load roles by names and assign to user
                if (userDto.roles && userDto.roles.length > 0) {
                    const roleSpec = new BaseSpecification();
                    roleSpec.addCriteria(`name IN (${userDto.roles.map(name => `'${name}'`).join(',')})`);
                    const roles = await this.roleRepository.getAllAsync(roleSpec);
                    user.roles = roles;
                }

                const createdUser = await this.userRepository.createAsync(user);
                return this.map(createdUser, CreateUserDto);
            },
        );
    }

    override async createRange(createEntitiesDtos: CreateUserDto[]): Promise<ResultDto<boolean>> {
        return this.executeServiceCall(
            `Create multiple Users`,
            async () => {
                const entities = this.mapArray(createEntitiesDtos, User);

                for (let i = 0; i < entities.length; i++) {
                    const dto = createEntitiesDtos[i];
                    entities[i].passwordHash = await bcrypt.hash(dto.password, 10);
                    entities[i].securityStamp = uuidv4();

                    // Load roles for each user
                    if (dto.roles && dto.roles.length > 0) {
                        const roleSpec = new BaseSpecification();
                        roleSpec.addCriteria(`name IN (${dto.roles.map(name => `'${name}'`).join(',')})`);
                        const roles = await this.roleRepository.getAllAsync(roleSpec);
                        entities[i].roles = roles;
                    }
                }

                const createdEntities = await this.userRepository.createRangeAsync(entities);
                return createdEntities.length === entities.length;
            },
        );
    }

    async findByUsername(username: string): Promise<ResultDto<UserDto>> {
        return this.executeServiceCall(
            'Find User by Username',
            async () => {
                const spec = new BaseSpecification();
                spec.addCriteria(`userName = '${username}'`);
                spec.addInclude('roles');

                const users = await this.userRepository.getAllAsync(spec);

                if (!users || users.length === 0) {
                    throw new NotFoundException('User not found');
                }

                return this.map(users[0], UserDto);
            }
        );
    }

    async findByEmail(email: string): Promise<ResultDto<UserDto>> {
        return this.executeServiceCall(
            'Find User by Email',
            async () => {
                const spec = new BaseSpecification();
                spec.addCriteria(`email = '${email}'`);
                spec.addInclude('roles');

                const users = await this.userRepository.getAllAsync(spec);

                if (!users || users.length === 0) {
                    throw new NotFoundException('User not found');
                }

                return this.map(users[0], UserDto);
            }
        );
    }

    async validatePassword(user: User, password: string): Promise<boolean> {
        return await bcrypt.compare(password, user.passwordHash);
    }

    async changePassword(changePasswordDto: ChangePasswordDto): Promise<ResultDto<UserDto>> {
        return this.executeServiceCall(
            'Change User Password',
            async () => {
                const spec = new BaseSpecification();
                spec.addCriteria(`id = ${changePasswordDto.userId}`);
                const users = await this.userRepository.getAllAsync(spec);

                if (!users || users.length === 0) {
                    throw new NotFoundException('User not found');
                }

                const user = users[0];
                const isValid = await this.validatePassword(user, changePasswordDto.currentPassword);

                if (!isValid) {
                    throw new UnauthorizedException('Current password is incorrect');
                }

                user.passwordHash = await bcrypt.hash(changePasswordDto.newPassword, 10);
                user.securityStamp = uuidv4();

                const updatedUser = await this.userRepository.updateAsync(user);
                return this.map(updatedUser, UserDto);
            }
        );
    }

    async addToRole(userId: number, roleName: string): Promise<ResultDto<void>> {
        return this.executeServiceCall(
            'Add User To Role',
            async () => {
                const userSpec = new BaseSpecification();
                userSpec.addCriteria(`id = ${userId}`);
                userSpec.addInclude('roles');
                const users = await this.userRepository.getAllAsync(userSpec);

                if (!users || users.length === 0) {
                    throw new NotFoundException('User not found');
                }

                const user = users[0];
                const roleSpec = new BaseSpecification();
                roleSpec.addCriteria(`name = '${roleName}'`);
                const roles = await this.roleRepository.getAllAsync(roleSpec);

                if (!roles || roles.length === 0) {
                    throw new NotFoundException('Role not found');
                }

                const role = roles[0];

                // Check if user already has this role
                const hasRole = user.roles?.some(r => r.id === role.id);
                if (hasRole) {
                    return;
                }

                // Add role to user's roles
                if (!user.roles) {
                    user.roles = [];
                }
                user.roles.push(role);

                await this.userRepository.updateAsync(user);
            }
        );
    }

    async removeFromRole(userId: number, roleName: string): Promise<ResultDto<void>> {
        return this.executeServiceCall(
            'Remove User From Role',
            async () => {
                const userSpec = new BaseSpecification();
                userSpec.addCriteria(`id = ${userId}`);
                userSpec.addInclude('roles');
                const users = await this.userRepository.getAllAsync(userSpec);

                if (!users || users.length === 0) {
                    throw new NotFoundException('User not found');
                }

                const user = users[0];
                const roleSpec = new BaseSpecification();
                roleSpec.addCriteria(`name = '${roleName}'`);
                const roles = await this.roleRepository.getAllAsync(roleSpec);

                if (!roles || roles.length === 0) {
                    throw new NotFoundException('Role not found');
                }

                const role = roles[0];

                // Remove role from user's roles
                if (user.roles) {
                    user.roles = user.roles.filter(r => r.id !== role.id);
                    await this.userRepository.updateAsync(user);
                }
            }
        );
    }

    async getUserRoles(userId: number): Promise<ResultDto<string[]>> {
        return this.executeServiceCall(
            'Get User Roles',
            async () => {
                const spec = new BaseSpecification();
                spec.addCriteria(`id = ${userId}`);
                spec.addInclude('roles');

                const users = await this.userRepository.getAllAsync(spec);

                if (!users || users.length === 0) {
                    return [];
                }

                const user = users[0];
                return user.roles?.map(role => role.name) || [];
            }
        );
    }

    async isInRole(userId: number, roleName: string): Promise<ResultDto<boolean>> {
        return this.executeServiceCall(
            'Is User In Role',
            async () => {
                const rolesResult = await this.getUserRoles(userId);

                if (!rolesResult.isSuccess) {
                    return false;
                }

                return rolesResult.data?.includes(roleName) || false;
            }
        );
    }

    async updateSecurityStamp(userId: number): Promise<ResultDto<void>> {
        return this.executeServiceCall(
            'Update Security Stamp',
            async () => {
                const spec = new BaseSpecification();
                spec.addCriteria(`id = ${userId}`);
                const users = await this.userRepository.getAllAsync(spec);

                if (!users || users.length === 0) {
                    throw new NotFoundException('User not found');
                }

                const user = users[0];
                user.securityStamp = uuidv4();
                await this.userRepository.updateAsync(user);
            }
        );
    }

    async isLockedOut(user: User): Promise<boolean> {
        if (!user.lockoutEnabled) {
            return false;
        }

        if (user.lockoutEnd && new Date(user.lockoutEnd) > new Date()) {
            return true;
        }

        return false;
    }

    async accessFailed(user: User): Promise<ResultDto<void>> {
        return this.executeServiceCall(
            'User Access Failed',
            async () => {
                user.accessFailedCount += 1;

                if (user.accessFailedCount >= 5) {
                    user.lockoutEnd = new Date(Date.now() + 15 * 60 * 1000);
                }

                await this.userRepository.updateAsync(user);
            }
        );
    }

    async resetAccessFailedCount(userId: number): Promise<ResultDto<void>> {
        return this.executeServiceCall(
            'Reset User Access Failed Count',
            async () => {
                const spec = new BaseSpecification();
                spec.addCriteria(`id = ${userId}`);
                const users = await this.userRepository.getAllAsync(spec);

                if (!users || users.length === 0) {
                    throw new NotFoundException('User not found');
                }

                const user = users[0];
                user.accessFailedCount = 0;
                user.lockoutEnd = null!;

                await this.userRepository.updateAsync(user);
            }
        );
    }

    async login(loginDto: LoginDto): Promise<ResultDto<{ accessToken: string; refreshToken: string; expiresIn: number }>> {
        return this.executeServiceCall(
            'Login',
            async () => {
                const spec = new BaseSpecification();
                spec.addCriteria(`userName = '${loginDto.userName}'`);
                spec.addInclude('roles');

                const users = await this.userRepository.getAllAsync(spec);

                if (!users || users.length === 0) {
                    throw new UnauthorizedException('Invalid credentials');
                }

                const user = users[0];

                if (await this.isLockedOut(user)) {
                    throw new UnauthorizedException('Account is locked');
                }

                const isPasswordValid = await this.validatePassword(user, loginDto.password);

                if (!isPasswordValid) {
                    await this.accessFailed(user);
                    throw new UnauthorizedException('Invalid credentials');
                }

                await this.resetAccessFailedCount(user.id);

                const roles = user.roles?.map(role => role.name) || [];
                const payload = {
                    username: user.userName,
                    sub: user.id,
                    email: user.email,
                    roles
                };

                const accessToken = this.jwtService.sign(payload);
                const refreshToken = await this.createRefreshToken(user.id);

                return {
                    accessToken,
                    refreshToken,
                    expiresIn: 900
                };
            }
        );
    }

    async createRefreshToken(userId: number): Promise<string> {
        const token = uuidv4();
        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + 7);

        const refreshToken = new RefreshToken();
        refreshToken.userId = userId;
        refreshToken.token = token;
        refreshToken.expiresAt = expiresAt;
        refreshToken.isRevoked = false;

        await this.refreshTokenRepository.createAsync(refreshToken);
        return token;
    }

    async validateRefreshToken(token: string): Promise<ResultDto<RefreshToken>> {
        return this.executeServiceCall(
            'Validate Refresh Token',
            async () => {
                const spec = new BaseSpecification();
                spec.addCriteria(`token = '${token}'`);

                const tokens = await this.refreshTokenRepository.getAllAsync(spec);

                if (!tokens || tokens.length === 0) {
                    throw new UnauthorizedException('Invalid refresh token');
                }

                const refreshToken = tokens[0];

                if (refreshToken.isRevoked) {
                    throw new UnauthorizedException('Invalid refresh token');
                }

                if (new Date(refreshToken.expiresAt) < new Date()) {
                    throw new UnauthorizedException('Refresh token expired');
                }

                return refreshToken;
            }
        );
    }

    async refreshToken(oldRefreshToken: string): Promise<ResultDto<{ accessToken: string; refreshToken: string; expiresIn: number }>> {
        return this.executeServiceCall(
            'Refresh Token',
            async () => {
                const tokenResult = await this.validateRefreshToken(oldRefreshToken);

                if (!tokenResult.isSuccess || !tokenResult.data) {
                    throw new UnauthorizedException('Invalid refresh token');
                }

                const refreshToken = tokenResult.data;

                const userSpec = new BaseSpecification();
                userSpec.addCriteria(`id = ${refreshToken.userId}`);
                userSpec.addInclude('roles');
                const users = await this.userRepository.getAllAsync(userSpec);

                if (!users || users.length === 0) {
                    throw new UnauthorizedException('User not found');
                }

                const user = users[0];
                await this.revokeRefreshToken(oldRefreshToken);

                const roles = user.roles?.map(role => role.name) || [];
                const payload = {
                    username: user.userName,
                    sub: user.id,
                    email: user.email,
                    roles
                };

                const accessToken = this.jwtService.sign(payload, { expiresIn: '15m' });
                const newRefreshToken = await this.createRefreshToken(user.id);

                return {
                    accessToken,
                    refreshToken: newRefreshToken,
                    expiresIn: 900,
                };
            }
        );
    }

    async revokeRefreshToken(token: string): Promise<ResultDto<void>> {
        return this.executeServiceCall(
            'Revoke Refresh Token',
            async () => {
                const spec = new BaseSpecification();
                spec.addCriteria(`token = '${token}'`);

                const tokens = await this.refreshTokenRepository.getAllAsync(spec);

                if (tokens && tokens.length > 0) {
                    const refreshToken = tokens[0];
                    refreshToken.isRevoked = true;
                    await this.refreshTokenRepository.updateAsync(refreshToken);
                }
            }
        );
    }

    async logout(refreshToken: string): Promise<ResultDto<{ message: string }>> {
        return this.executeServiceCall(
            'Logout',
            async () => {
                await this.revokeRefreshToken(refreshToken);
                return { message: 'Logged out successfully' };
            }
        );
    }
}