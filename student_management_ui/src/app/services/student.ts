
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private students: Student[] = [];

  students$ = new BehaviorSubject<Student[]>([]);

  addStudent(student: Student): void {
    this.students.push(student);
    this.students$.next([...this.students]);
  }

  getStudents(): Student[] {
    return this.students;
  }

  updateStudent(student: Student): void {
    const index = this.students.findIndex(
      s => s.id === student.id
    );

    if (index !== -1) {
      this.students[index] = student;
      this.students$.next([...this.students]);
    }
  }

  deleteStudent(id: number): void {
    this.students = this.students.filter(
      s => s.id !== id
    );

    this.students$.next([...this.students]);
  }

  searchStudents(value: string): Student[] {
    const search = value.toLowerCase();

    return this.students.filter(s =>
      s.fullName.toLowerCase().includes(search) ||
      s.email.toLowerCase().includes(search) ||
      s.course.toLowerCase().includes(search)
    );
  }
}
