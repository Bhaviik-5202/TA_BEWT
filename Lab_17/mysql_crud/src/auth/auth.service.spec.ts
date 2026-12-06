import { Test, TestingModule } from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';
import { vi } from 'vitest';
import { AuthService } from './auth.service.js';
import { UsersService } from '../users/users.service.js';

describe('AuthService', () => {
  let service: AuthService;
  const mockUserStore = new Map<string, any>();

  const mockUsersService = {
    findByEmail: vi.fn(async (email: string) => mockUserStore.get(email) ?? null),
    create: vi.fn(async (data: any) => {
      const user = { id: 1, resetToken: null, resetTokenExpiry: null, ...data };
      mockUserStore.set(user.email, user);
      return user;
    }),
    saveResetToken: vi.fn(async (userId: number, resetToken: string, resetTokenExpiry: Date) => {
      for (const user of mockUserStore.values()) {
        if (user.id === userId) {
          user.resetToken = resetToken;
          user.resetTokenExpiry = resetTokenExpiry;
        }
      }
    }),
    findByResetToken: vi.fn(async (token: string) => {
      for (const user of mockUserStore.values()) {
        if (user.resetToken === token) return user;
      }
      return null;
    }),
    updatePassword: vi.fn(async (userId: number, hashedPassword: string) => {
      for (const user of mockUserStore.values()) {
        if (user.id === userId) {
          user.password = hashedPassword;
          user.resetToken = null;
          user.resetTokenExpiry = null;
        }
      }
    }),
  };

  const mockJwtService = {
    signAsync: vi.fn(async () => 'mock-jwt-token'),
  };

  beforeEach(async () => {
    mockUserStore.clear();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: UsersService, useValue: mockUsersService },
        { provide: JwtService, useValue: mockJwtService },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should register, login, generate forgot-password token, and reset password', async () => {
    const reg = await service.register({
      name: 'Test Student',
      email: 'student@example.com',
      password: 'Password123',
    });
    expect(reg.user.email).toBe('student@example.com');

    const loginRes = await service.login({
      email: 'student@example.com',
      password: 'Password123',
    });
    expect(loginRes.access_token).toBe('mock-jwt-token');

    const forgotRes = await service.forgotPassword({ email: 'student@example.com' });
    expect(forgotRes.resetToken).toBeDefined();

    const resetRes = await service.resetPassword({
      token: forgotRes.resetToken,
      newPassword: 'NewPassword456',
    });
    expect(resetRes.message).toBe('Password has been reset successfully');

    const relogin = await service.login({
      email: 'student@example.com',
      password: 'NewPassword456',
    });
    expect(relogin.access_token).toBe('mock-jwt-token');
  });
});
