import { Test, TestingModule } from '@nestjs/testing';
import { StudentController } from './student.controller.js';
import { StudentService } from './student.service.js';

describe('StudentController', () => {
  let controller: StudentController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [StudentController],
      providers: [StudentService],
    }).compile();

    controller = module.get<StudentController>(StudentController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should return expected strings for all CRUD methods', () => {
    expect(controller.findAll()).toBe('Hello world To FindAll');
    expect(controller.findOne('1')).toBe('Hello world To FindOne');
    expect(controller.insert({ name: 'Test' })).toBe('Hello world To Insert');
    expect(controller.update('1', { name: 'Updated' })).toBe(
      'Hello world To Update',
    );
    expect(controller.delete('1')).toBe('Hello world To Delete');
  });
});
