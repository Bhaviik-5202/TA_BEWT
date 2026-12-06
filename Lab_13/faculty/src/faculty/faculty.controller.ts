import { Controller, Get, Post, Put, Delete, Param } from '@nestjs/common';

@Controller('faculty')
export class FacultyController {
  @Get()
  findAll() {
    return 'All Faculties';
  }

  @Get('helloWorld')
  helloWorld() {
    return 'hello world';
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return 'Faculty Found: ' + id;
  }

  @Post()
  insert() {
    return 'Faculty Inserted Successfully';
  }

  @Put(':id')
  update(@Param('id') id: string) {
    return 'Faculty Updated: ' + id;
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return 'Faculty Deleted: ' + id;
  }
}
