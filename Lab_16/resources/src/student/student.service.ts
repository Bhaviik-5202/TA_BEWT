import { Injectable } from "@nestjs/common";

@Injectable()
export class StudentService {
  students = [
    { id: 1, name: "Bhavik", age: 20 },
    { id: 2, name: "Manav", age: 21 },
    { id: 3, name: "Dhruv", age: 19 },
  ];

  // Get all students
  findAll() {
    return this.students;
  }

  // Get student by ID
  findOne(id: number) {
    return this.students.find((student) => student.id === id);
  }

  // Insert new student
  create(data: any) {
    const student = {
      id: this.students.length + 1,
      ...data,
    };

    this.students.push(student);
    return student;
  }

  // Update student
  update(id: number, data: any) {
    const student = this.findOne(id);

    if (!student) {
      return "Student Not Found";
    }

    Object.assign(student, data);
    return student;
  }

  // Delete student
  remove(id: number) {
    const index = this.students.findIndex((student) => student.id === id);

    if (index === -1) {
      return "Student Not Found";
    }

    this.students.splice(index, 1);
    return "Student Deleted Successfully";
  }
}
