import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { vi } from 'vitest';
import { Student } from './entities/student.entity.js';
import { StudentService } from './student.service.js';

describe('StudentService', () => {
  let service: StudentService;
  const mockRepository = {
    create: vi.fn(),
    save: vi.fn(),
    find: vi.fn(),
    findOne: vi.fn(),
    merge: vi.fn(),
    remove: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        StudentService,
        { provide: getRepositoryToken(Student), useValue: mockRepository },
      ],
    }).compile();

    service = module.get<StudentService>(StudentService);
  });

  it('should create a student with required fields', async () => {
    const dto = {
      StudentName: 'Aarav Patel',
      StudentAge: 20,
      StudentGender: 'Male',
      StudentRollNo: '25CS101',
      StudentSemester: '4',
    };
    const saved = { StudentID: 1, ...dto };
    mockRepository.create.mockReturnValue(dto);
    mockRepository.save.mockResolvedValue(saved);

    const result = await service.create(dto);
    expect(mockRepository.create).toHaveBeenCalledWith(dto);
    expect(mockRepository.save).toHaveBeenCalledWith(dto);
    expect(result).toEqual(saved);
  });

  it('should reject invalid student payload on create', async () => {
    await expect(
      service.create({
        StudentName: '',
        StudentAge: 20,
        StudentGender: 'Male',
        StudentRollNo: '25CS101',
        StudentSemester: '4',
      }),
    ).rejects.toThrow(BadRequestException);
  });

  it('should return all students', async () => {
    const students = [{ StudentID: 1, StudentName: 'Aarav' }];
    mockRepository.find.mockResolvedValue(students);

    expect(await service.findAll()).toEqual(students);
  });

  it('should throw NotFoundException when student does not exist', async () => {
    mockRepository.findOne.mockResolvedValue(null);
    await expect(service.findOne(99)).rejects.toThrow(NotFoundException);
  });

  it('should update an existing student', async () => {
    const existing = { StudentID: 1, StudentName: 'Aarav', StudentAge: 20 };
    const merged = { ...existing, StudentAge: 21 };
    mockRepository.findOne.mockResolvedValue(existing);
    mockRepository.merge.mockReturnValue(merged);
    mockRepository.save.mockResolvedValue(merged);

    const result = await service.update(1, { StudentAge: 21 });
    expect(result).toEqual(merged);
  });

  it('should delete an existing student', async () => {
    const existing = { StudentID: 1, StudentName: 'Aarav' };
    mockRepository.findOne.mockResolvedValue(existing);
    mockRepository.remove.mockResolvedValue(existing);

    const result = await service.remove(1);
    expect(mockRepository.remove).toHaveBeenCalledWith(existing);
    expect(result).toEqual({
      message: 'Student deleted successfully',
      StudentID: 1,
    });
  });
});
