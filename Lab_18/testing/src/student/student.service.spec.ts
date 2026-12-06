import { Test, TestingModule } from '@nestjs/testing';
import { StudentService } from './student.service.js';

describe('StudentService', () => {
  let service: StudentService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [StudentService],
    }).compile();

    service = module.get<StudentService>(StudentService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return all students', () => {
    expect(service.findAll()).toEqual([
      { id: 1, name: 'Bhavik', age: 20 },
      { id: 2, name: 'Ashish', age: 21 },
    ]);
  });

  it('should return student by ID', () => {
    expect(service.findOne(1)).toEqual({
      id: 1,
      name: 'Bhavik',
      age: 20,
    });
  });

  it('should create a student', () => {
    const student = { id: 3, name: 'Raj', age: 22 };

    expect(service.create(student)).toEqual(student);
  });

  it('should update a student', () => {
    expect(service.update(1, { name: 'Karan' })).toEqual({
      id: 1,
      name: 'Karan',
      age: 20,
    });
  });

  it('should delete a student', () => {
    expect(service.remove(1)).toBe(
      'Student deleted successfully',
    );

    expect(service.findOne(1)).toBeUndefined();
  });
});