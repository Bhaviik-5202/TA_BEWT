import {
    Controller,
    Get,
    Post,
    Patch,
    Delete,
    Param,
    Body,
} from '@nestjs/common';

import { StudentService } from './student.service.js';

@Controller('students')
export class StudentController {
    constructor(private studentService: StudentService) { }

    @Get()
    findAll() {
        return this.studentService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.studentService.findOne(Number(id));
    }

    @Post()
    create(@Body() student: any) {
        return this.studentService.create(student);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() data: any) {
        return this.studentService.update(Number(id), data);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.studentService.remove(Number(id));
    }
}