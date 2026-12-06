import { Controller, Get, Post, Put, Delete, Param } from '@nestjs/common';

@Controller('student')
export class StudentController {
  // Find All Students
  @Get()
  findAll() {
    return 'All Students';
  }

  @Get('helloWorld')
  helloWorld() {
    return 'hello world';
  }

  // Find One Student
  @Get(':id')
  findOne(@Param('id') id: string) {
    return 'Student Found: ' + id;
  }

  // Insert Student
  @Post()
  insert() {
    return 'Student Inserted Successfully';
  }

  // Update Student
  @Put(':id')
  update(@Param('id') id: string) {
    return 'Student Updated: ' + id;
  }

  // Delete Student
  @Delete(':id')
  delete(@Param('id') id: string) {
    return 'Student Deleted: ' + id;
  }
}
