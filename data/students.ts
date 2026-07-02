export interface Student {
  id: string;
  name: string;
  email: string;
  major: string;
  grade: string;
}

// បង្កើតទិន្នន័យគំរូដំបូង
let students: Student[] = [
  { id: "1", name: "សុខ ចាន់ដារ៉ា", email: "dara.sokh@email.com", major: "វិទ្យាសាស្ត្រកុំព្យូទ័រ", grade: "ឆ្នាំទី ៣" },
  { id: "2", name: "ចាន់ ធីតា", email: "thida.chan@email.com", major: "ព័ត៌មានវិទ្យា", grade: "ឆ្នាំទី ៤" },
  { id: "3", name: "កែវ វិបុល", email: "vibol.keo@email.com", major: "រចនាគេហទំព័រ", grade: "ឆ្នាំទី ២" },
];

export const getStudents = (): Student[] => students;

export const getStudentById = (id: string): Student | undefined => {
  return students.find((student) => student.id === id);
};

export const addStudent = (student: Omit<Student, "id">): Student => {
  const newStudent = {
    ...student,
    id: (students.length + 1).toString(),
  };
  students.push(newStudent);
  return newStudent;
};