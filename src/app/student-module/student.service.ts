import { Injectable, signal } from '@angular/core';
import { Student } from './student-module.component';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  // Private signal to store students array
  private studentsSignal = signal<Student[]>([]);
  
  // Public readonly signal for components to read
  students = this.studentsSignal.asReadonly();
  
  // Method to add a new student
  addStudent(studentData: Omit<Student, 'id'>): void {
    const newStudent: Student = {
      ...studentData,
      id: this.generateId()
    };
    
    this.studentsSignal.update(current => [...current, newStudent]);
  }
  
  // Method to update an existing student
  updateStudent(id: number, studentData: Omit<Student, 'id'>): void {
    this.studentsSignal.update(current => 
      current.map(student => 
        student.id === id 
          ? { ...studentData, id } 
          : student
      )
    );
  }
  
  // Method to get student by ID (for future edit functionality)
  getStudentById(id: number): Student | undefined {
    return this.studentsSignal().find(student => student.id === id);
  }
  
  // Simple ID generation (in real app, this would come from backend)
  private generateId(): number {
    const currentStudents = this.studentsSignal();
    return currentStudents.length > 0 
      ? Math.max(...currentStudents.map(s => s.id || 0)) + 1 
      : 1;
  }

  

}
