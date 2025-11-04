import { Module } from '@nestjs/common';
import { UsersController } from './presentation/controllers/user.controller';
import { UserRepository } from './infrastructure/data/repositories/user.repository';
import { UserService } from './application/services/user.service';
import { RefreshTokenRepository } from './infrastructure/data/repositories/refresh-token.repository';
import { RolesModule } from 'src/roles/roles.module';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './domain/models/user.model';
import { UserClaim } from './domain/models/user-claim.model';
import { RefreshToken } from './domain/models/refresh-token.model';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './infrastructure/strategies/jwt.strategy';
import { JwtAuthGuard } from './presentation/guards/jwt-auth.guard';

@Module({
  imports: [
    TypeOrmModule.forFeature([User, UserClaim, RefreshToken]),
    RolesModule,
    ConfigModule,
    PassportModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get<string>('JWT_SECRET'),
        signOptions: { expiresIn: config.get<number>('JWT_EXPIRES_IN') },
      }),
    }),
  ],

  controllers: [UsersController],
  providers: [
    UserRepository,
    RefreshTokenRepository,
    UserService,
    JwtStrategy,
    JwtAuthGuard
  ]
})
export class UsersModule { }
