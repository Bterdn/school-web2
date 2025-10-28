import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentScreen } from './student-screen';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'student',
    pathMatch: 'full',
  },
  {
    path: '',
    component: StudentScreen,
  },
];

@NgModule({
  declarations: [StudentScreen],
  imports: [CommonModule, RouterModule.forChild(routes)],
})
export class StudentScreenModule {}
