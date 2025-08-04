import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';
import { Student } from '../student-module.component';
import { StudentService } from '../student.service';

// PrimeNG imports
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-student-list',
  imports: [RouterLink, CommonModule, DatePipe, ButtonModule, CardModule],
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss']
})
export class StudentListComponent {
  // Inject the student service
  private studentService = inject(StudentService);
  
  // Get students signal from service
  students = this.studentService.students;
  
  // Track function for ngFor performance
  trackStudentById(index: number, student: Student): number {
    return student.id || index;
  }
}
