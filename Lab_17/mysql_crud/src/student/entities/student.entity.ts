import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('students')
export class Student {
  @PrimaryGeneratedColumn()
  StudentID: number;

  @Column()
  StudentName: string;

  @Column()
  StudentAge: number;

  @Column()
  StudentGender: string;

  @Column()
  StudentRollNo: string;

  @Column()
  StudentSemester: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
