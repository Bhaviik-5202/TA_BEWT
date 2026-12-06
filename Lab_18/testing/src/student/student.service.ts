import { Injectable } from '@nestjs/common';

@Injectable()
export class StudentService {
    private students = [
        { id: 1, name: 'Bhavik', age: 20 },
        { id: 2, name: 'Ashish', age: 21 },
        { id: 3, name: 'Piyush', age: 23 },
    ];

    findAll() {
        return this.students;
    }

    findOne(id: number) {
        return this.students.find((student) => student.id === id);
    }

    create(student: any) {
        this.students.push(student);
        return student;
    }

    update(id: number, data: any) {
        const student = this.findOne(id);

        if (student) {
            Object.assign(student, data);
        }

        return student;
    }

    remove(id: number) {
        this.students = this.students.filter(
            (student) => student.id !== id,
        );

        return 'Student deleted successfully';
    }
}