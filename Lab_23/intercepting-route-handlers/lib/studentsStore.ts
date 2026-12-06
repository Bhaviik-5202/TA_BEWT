export interface Student {
  id: number;
  name: string;
  branch: string;
  semester: number;
}

const students: Student[] = [
  { id: 1, name: "Aarav Patel", branch: "CSE", semester: 4 },
  { id: 2, name: "Diya Shah", branch: "IT", semester: 4 },
  { id: 3, name: "Karan Mehta", branch: "CSE", semester: 6 },
];

export function getAllStudents(): Student[] {
  return students;
}

export function getStudentById(id: number): Student | undefined {
  return students.find((s) => s.id === id);
}

export function addStudent(data: Omit<Student, "id">): Student {
  const nextId = students.length ? Math.max(...students.map((s) => s.id)) + 1 : 1;
  const created: Student = { id: nextId, ...data };
  students.push(created);
  return created;
}

export function updateStudent(
  id: number,
  data: Partial<Omit<Student, "id">>
): Student | null {
  const student = getStudentById(id);
  if (!student) return null;
  Object.assign(student, data);
  return student;
}

export function deleteStudent(id: number): boolean {
  const idx = students.findIndex((s) => s.id === id);
  if (idx === -1) return false;
  students.splice(idx, 1);
  return true;
}
