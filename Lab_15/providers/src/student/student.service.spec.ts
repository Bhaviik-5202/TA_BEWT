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

  it('should return expected strings for all CRUD methods', () => {
    expect(service.findAll()).toBe('Hello world To FindAll');
    expect(service.findOne('1')).toBe('Hello world To FindOne');
    expect(service.insert({ name: 'Test' })).toBe('Hello world To Insert');
    expect(service.update('1', { name: 'Updated' })).toBe(
      'Hello world To Update',
    );
    expect(service.delete('1')).toBe('Hello world To Delete');
  });
});
