import { Injectable } from '@nestjs/common';

export interface Faculty {
  id: number;
  name: string;
  department: string;
  designation: string;
}

@Injectable()
export class FacultyService {
  faculties: Faculty[] = [
    { id: 1, name: 'Dr. Ramesh Patel', department: 'CSE', designation: 'Professor' },
    { id: 2, name: 'Prof. Sneha Shah', department: 'IT', designation: 'Assistant Professor' },
    { id: 3, name: 'Prof. Krunal Mehta', department: 'CSE', designation: 'Associate Professor' },
  ];

  findAll() {
    return this.faculties;
  }

  findOne(id: number) {
    return this.faculties.find((faculty) => faculty.id === id);
  }

  create(data: Omit<Faculty, 'id'>) {
    const nextId = this.faculties.length ? Math.max(...this.faculties.map((f) => f.id)) + 1 : 1;
    const faculty: Faculty = { id: nextId, ...data };
    this.faculties.push(faculty);
    return faculty;
  }

  update(id: number, data: Partial<Omit<Faculty, 'id'>>) {
    const faculty = this.findOne(id);
    if (!faculty) {
      return 'Faculty Not Found';
    }
    Object.assign(faculty, data);
    return faculty;
  }

  remove(id: number) {
    const index = this.faculties.findIndex((faculty) => faculty.id === id);
    if (index === -1) {
      return 'Faculty Not Found';
    }
    this.faculties.splice(index, 1);
    return 'Faculty Deleted Successfully';
  }
}
