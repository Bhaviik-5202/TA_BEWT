import { Test, TestingModule } from '@nestjs/testing';
import { vi } from 'vitest';
import { StudentController } from './student.controller.js';
import { StudentService } from './student.service.js';

describe('StudentController', () => {
  let controller: StudentController;
  const mockStudentService = {
    create: vi.fn(),
    findAll: vi.fn(),
    findOne: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      controllers: [StudentController],
      providers: [{ provide: StudentService, useValue: mockStudentService }],
    }).compile();

    controller = module.get<StudentController>(StudentController);
  });

  it('should delegate CRUD operations to StudentService', async () => {
    const dto = {
      StudentName: 'Diya Shah',
      StudentAge: 19,
      StudentGender: 'Female',
      StudentRollNo: '25CS102',
      StudentSemester: '4',
    };
    mockStudentService.create.mockResolvedValue({ StudentID: 1, ...dto });
    mockStudentService.findAll.mockResolvedValue([{ StudentID: 1, ...dto }]);
    mockStudentService.findOne.mockResolvedValue({ StudentID: 1, ...dto });
    mockStudentService.update.mockResolvedValue({
      StudentID: 1,
      ...dto,
      StudentSemester: '5',
    });
    mockStudentService.remove.mockResolvedValue({
      message: 'Student deleted successfully',
      StudentID: 1,
    });

    expect(await controller.create(dto)).toMatchObject({ StudentID: 1 });
    expect(await controller.findAll()).toHaveLength(1);
    expect(await controller.findOne(1)).toMatchObject({ StudentID: 1 });
    expect(await controller.update(1, { StudentSemester: '5' })).toMatchObject({
      StudentSemester: '5',
    });
    expect(await controller.replace(1, { StudentSemester: '5' })).toMatchObject(
      { StudentSemester: '5' },
    );
    expect(await controller.remove(1)).toEqual({
      message: 'Student deleted successfully',
      StudentID: 1,
    });
  });
});
