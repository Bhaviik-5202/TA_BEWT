
import { Injectable } from '@nestjs/common';

@Injectable()
export class StudentService {

  // Find All Students
  findAll(): string {
    return 'Hello world To FindAll';
  }

  // Find One Student
  findOne(id: string): string {
    return 'Hello world To FindOne';
  }

  // Insert Student
  insert(student: any): string {
    return 'Hello world To Insert';
  }

  // Update Student
  update(id: string, student: any): string {
    return 'Hello world To Update';
  }

  // Delete Student
  delete(id: string): string {
    return 'Hello world To Delete';
  }
}
