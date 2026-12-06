
import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body
} from '@nestjs/common';

import { StudentService } from './student.service.js';

@Controller('students')
export class StudentController {

  // Dependency Injection
  constructor(private readonly studentService: StudentService) { }

  // Find All Students
  @Get()
  findAll(): string {
    return this.studentService.findAll();
  }

  // Find One Student
  @Get(':id')
  findOne(@Param('id') id: string): string {
    return this.studentService.findOne(id);
  }

  // Insert Student
  @Post()
  insert(@Body() student: any): string {
    return this.studentService.insert(student);
  }

  // Update Student
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() student: any
  ): string {
    return this.studentService.update(id, student);
  }

  // Delete Student
  @Delete(':id')
  delete(@Param('id') id: string): string {
    return this.studentService.delete(id);
  }
}
