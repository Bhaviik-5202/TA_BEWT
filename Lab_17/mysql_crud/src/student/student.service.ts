import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Student } from './entities/student.entity.js';
import { CreateStudentDto } from './dto/create-student.dto.js';
import { UpdateStudentDto } from './dto/update-student.dto.js';

@Injectable()
export class StudentService {
  constructor(
    @InjectRepository(Student)
    private studentRepository: Repository<Student>,
  ) {}

  // Create Student
  async create(dto: CreateStudentDto) {
    const existing = await this.studentRepository.findOne({
      where: { StudentRollNo: dto.StudentRollNo },
    });

    if (existing) {
      throw new ConflictException('Roll number already exists');
    }

    const student = this.studentRepository.create(dto);

    return this.studentRepository.save(student);
  }

  // Get All Students
  findAll() {
    return this.studentRepository.find();
  }

  // Get Student By ID
  async findOne(id: number) {
    const student = await this.studentRepository.findOne({
      where: { StudentID: id },
    });

    if (!student) {
      throw new NotFoundException('Student not found');
    }

    return student;
  }

  // Update Student
  async update(id: number, dto: UpdateStudentDto) {
    const student = await this.findOne(id);

    if (dto.StudentRollNo) {
      const existing = await this.studentRepository.findOne({
        where: { StudentRollNo: dto.StudentRollNo },
      });

      if (existing && existing.StudentID !== id) {
        throw new ConflictException('Roll number already exists');
      }
    }

    Object.assign(student, dto);

    return this.studentRepository.save(student);
  }

  // Delete Student
  async remove(id: number) {
    const student = await this.findOne(id);

    await this.studentRepository.remove(student);

    return {
      message: 'Student deleted successfully',
    };
  }
}
