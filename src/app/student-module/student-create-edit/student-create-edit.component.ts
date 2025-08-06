import { Component, signal, inject, OnInit } from '@angular/core';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Student } from '../student-module.component';
import { StudentService } from '../student.service';
import { CommonModule } from '@angular/common';
// PrimeNG imports
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { FloatLabelModule } from 'primeng/floatlabel';
import { CalendarModule } from 'primeng/calendar';

@Component({
  selector: 'app-student-create-edit',
  imports: [
    RouterLink, 
    FormsModule,
    CommonModule,
    InputTextModule, 
    ButtonModule, 
    CardModule, 
    FloatLabelModule,
    CalendarModule
  ],
  templateUrl: './student-create-edit.component.html',
  styleUrls: ['./student-create-edit.component.scss']
})
export class StudentCreateEditComponent implements OnInit {
  isEditMode = false;
  editingStudentId: number | null = null;
  
  // Inject services
  private studentService = inject(StudentService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  date: Date | null = null;

  onDateChange(selectedDate: Date): void {
    this.date = selectedDate; // Direct Date object
  }

  formFields = signal({
    name: '',
    email: '',
    dateOfBirth: '',
    universityName: '',
    department: ''
  });

  ngOnInit(): void {
    // Check if we're in edit mode by looking at route parameters
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.editingStudentId = parseInt(id, 10);
      this.loadStudentData();
    }
  }

  private loadStudentData(): void {
    if (this.editingStudentId) {
      const student = this.studentService.getStudentById(this.editingStudentId);
      if (student) {
        // Convert date back to string format for the form
        const dateString = student.dateOfBirth instanceof Date 
          ? student.dateOfBirth.toISOString().split('T')[0]
          : student.dateOfBirth;
          
        this.formFields.set({
          name: student.name,
          email: student.email,
          dateOfBirth: dateString,
          universityName: student.universityName,
          department: student.department
        });
      }
    }
  }

  onNameChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.updateField('name', value);
  }

  onEmailChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.updateField('email', value);
  }

  onDateOfBirthChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.updateField('dateOfBirth', value);
  }

  onUniversityNameChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.updateField('universityName', value);
  }

  onDepartmentChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.updateField('department', value);
  }

  private updateField(field: keyof ReturnType<typeof this.formFields>, value: string): void {
    this.formFields.update(current => ({
      ...current,
      [field]: value
    }));
  }

  onSubmit(): void {
    const formData = this.formFields();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.dateOfBirth || 
        !formData.universityName || !formData.department) {
      alert('Please fill in all fields');
      return;
    }

    if (this.isEditMode && this.editingStudentId) {
      // Update existing student
      this.studentService.updateStudent(this.editingStudentId, {
        name: formData.name,
        email: formData.email,
        dateOfBirth: new Date(formData.dateOfBirth),
        universityName: formData.universityName,
        department: formData.department
      });
    } else {
      // Add new student
      this.studentService.addStudent({
        name: formData.name,
        email: formData.email,
        dateOfBirth: new Date(formData.dateOfBirth),
        universityName: formData.universityName,
        department: formData.department
      });
    }

    // Reset form
    this.formFields.set({
      name: '',
      email: '',
      dateOfBirth: '',
      universityName: '',
      department: ''
    });

    // Navigate to student list
    this.router.navigate(['/students']);
  }
}
