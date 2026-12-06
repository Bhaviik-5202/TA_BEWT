import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { FacultyService } from './faculty.service.js';

@Controller('faculty')
export class FacultyController {
  constructor(private readonly facultyService: FacultyService) {}

  @Get()
  findAll() {
    return this.facultyService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.facultyService.findOne(Number(id));
  }

  @Post()
  create(@Body() data: any) {
    return this.facultyService.create(data);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() data: any) {
    return this.facultyService.update(Number(id), data);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.facultyService.remove(Number(id));
  }
}
