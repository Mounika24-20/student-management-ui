
import { Component } from '@angular/core';
import { StudentForm } from './components/student-form/student-form';
import { StudentList } from './components/student-list/student-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentForm, StudentList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
