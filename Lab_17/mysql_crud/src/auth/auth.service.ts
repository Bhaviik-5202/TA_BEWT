import {
    Injectable,
    ConflictException,
    UnauthorizedException,
    NotFoundException,
    BadRequestException,
} from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { randomBytes } from 'node:crypto';

import { UsersService } from '../users/users.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { ForgotPasswordDto } from './dto/forgot-password.dto.js';
import { ResetPasswordDto } from './dto/reset-password.dto.js';

@Injectable()
export class AuthService {

    constructor(
        private usersService: UsersService,
        private jwtService: JwtService,
    ) { }

    // Register User
    async register(dto: RegisterDto) {

        const existingUser = await this.usersService.findByEmail(
            dto.email,
        );

        if (existingUser) {
            throw new ConflictException('Email already registered');
        }

        const hashedPassword = await bcrypt.hash(
            dto.password,
            10,
        );

        const user = await this.usersService.create({
            name: dto.name,
            email: dto.email,
            password: hashedPassword,
        });

        return {
            message: 'Registration successful',
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
            },
        };
    }

    // Login User
    async login(dto: LoginDto) {

        const user = await this.usersService.findByEmail(
            dto.email,
        );

        if (!user) {
            throw new UnauthorizedException('Invalid email or password');
        }

        const isPasswordValid = await bcrypt.compare(
            dto.password,
            user.password,
        );

        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid email or password');
        }

        const payload = {
            sub: user.id,
            email: user.email,
        };

        const token = await this.jwtService.signAsync(payload);

        return {
            message: 'Login successful',
            access_token: token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
            },
        };
    }

    // Forgot Password - Generate Reset Token
    async forgotPassword(dto: ForgotPasswordDto) {
        const user = await this.usersService.findByEmail(dto.email);
        if (!user) {
            throw new NotFoundException('No user found with this email');
        }

        const resetToken = randomBytes(24).toString('hex');
        const resetTokenExpiry = new Date(Date.now() + 15 * 60 * 1000);

        await this.usersService.saveResetToken(
            user.id,
            resetToken,
            resetTokenExpiry,
        );

        return {
            message: 'Password reset token generated successfully',
            resetToken,
            expiresAt: resetTokenExpiry.toISOString(),
        };
    }

    // Reset Password using Token
    async resetPassword(dto: ResetPasswordDto) {
        if (!dto.token || !dto.newPassword) {
            throw new BadRequestException('Token and newPassword are required');
        }

        const user = await this.usersService.findByResetToken(dto.token);
        if (!user || !user.resetTokenExpiry) {
            throw new BadRequestException('Invalid or expired reset token');
        }

        if (user.resetTokenExpiry.getTime() < Date.now()) {
            throw new BadRequestException('Reset token has expired');
        }

        const hashedPassword = await bcrypt.hash(dto.newPassword, 10);
        await this.usersService.updatePassword(user.id, hashedPassword);

        return {
            message: 'Password has been reset successfully',
        };
    }

}