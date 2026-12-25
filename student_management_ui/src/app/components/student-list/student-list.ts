
import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList implements OnInit, OnDestroy {

  students: Student[] = [];
  searchText = '';

  private subscription!: Subscription;

constructor(
  private studentService: StudentService,
  private cdr: ChangeDetectorRef
) {}

 ngOnInit(): void {
  this.subscription = this.studentService.students$.subscribe(
    (data: Student[]) => {
      console.log('LIST RECEIVED:', data);
      this.students = [...data];
      this.cdr.markForCheck();
    }
  );
}

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  searchStudents(): void {
    this.students = this.searchText.trim()
      ? this.studentService.searchStudents(this.searchText)
      : this.studentService.getStudents();
  }

  editStudent(student: Student): void {
    const name = prompt('Enter new name:', student.fullName);

    if (name && name.trim()) {
      this.studentService.updateStudent({
        ...student,
        fullName: name.trim()
      });
    }
  }

  deleteStudent(id: number): void {
    if (confirm('Delete this student?')) {
      this.studentService.deleteStudent(id);
    }
  }
}
