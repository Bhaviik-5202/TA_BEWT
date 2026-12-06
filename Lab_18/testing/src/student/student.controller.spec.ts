import { jest } from '@jest/globals';
import { Test, TestingModule } from '@nestjs/testing';
import { StudentController } from './student.controller.js';
import { StudentService } from './student.service.js';

describe('StudentController', () => {
  let controller: StudentController;

  const mockStudentService = {
    findAll: jest.fn().mockReturnValue([
      { id: 1, name: 'Rahul', age: 20 },
    ]),

    findOne: jest.fn().mockReturnValue({
      id: 1,
      name: 'Rahul',
      age: 20,
    }),

    create: jest.fn().mockImplementation((student) => student),

    update: jest.fn().mockReturnValue({
      id: 1,
      name: 'Amit',
      age: 20,
    }),

    remove: jest.fn().mockReturnValue(
      'Student deleted successfully',
    ),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [StudentController],
      providers: [
        {
          provide: StudentService,
          useValue: mockStudentService,
        },
      ],
    }).compile();

    controller = module.get<StudentController>(StudentController);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should return all students', () => {
    expect(controller.findAll()).toEqual([
      { id: 1, name: 'Rahul', age: 20 },
    ]);
  });

  it('should return student by ID', () => {
    expect(controller.findOne('1')).toEqual({
      id: 1,
      name: 'Rahul',
      age: 20,
    });
  });

  it('should create a student', () => {
    const student = { id: 2, name: 'Raj', age: 22 };

    expect(controller.create(student)).toEqual(student);
  });

  it('should update a student', () => {
    expect(controller.update('1', { name: 'Amit' })).toEqual({
      id: 1,
      name: 'Amit',
      age: 20,
    });
  });

  it('should delete a student', () => {
    expect(controller.remove('1')).toBe(
      'Student deleted successfully',
    );
  });
});