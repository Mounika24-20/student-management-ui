
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm {

  student: Student = {
    id: 0,
    fullName: '',
    email: '',
    course: '',
    age: 0
  };

  message = '';

constructor(private studentService: StudentService) {
  console.log('FORM SERVICE:', this.studentService);
}

 addStudent(): void {

  console.log('Add button clicked');
  console.log('Student details:', this.student);

  const newStudent: Student = {
    ...this.student,
    id: Date.now()
  };

  this.studentService.addStudent(newStudent);

  console.log('Students in service:',
    this.studentService.getStudents());

  this.message = 'Student added successfully!';

  this.student = {
    id: 0,
    fullName: '',
    email: '',
    course: '',
    age: 0
  };
 }
}