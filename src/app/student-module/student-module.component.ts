import { Component } from '@angular/core';

// Export Student interface for use by child components
export interface Student {
  id?: number;
  name: string;
  email: string;
  dateOfBirth: Date;
  universityName: string;
  department: string;
}

@Component({
  selector: 'app-student-module',
  imports: [],
  templateUrl: './student-module.component.html',
  styleUrl: './student-module.component.scss'
})
export class StudentModuleComponent {

}
