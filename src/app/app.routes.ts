import { Routes } from '@angular/router';
import { StudentCreateEditComponent } from './student-module/student-create-edit/student-create-edit.component';
import { StudentListComponent } from './student-module/student-list/student-list.component';


export const routes: Routes = [
    { path: '', redirectTo: '/students', pathMatch: 'full'},
    { path: 'students', component: StudentListComponent},
    { path: 'students/create', component: StudentCreateEditComponent},
    { path: 'students/edit/:id', component: StudentCreateEditComponent}
];
