import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TeacherScreen } from './teacher-screen';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'teacher',
    pathMatch: 'full',
  },
  {
    path: '',
    component: TeacherScreen,
  },
];

@NgModule({
  declarations: [TeacherScreen],
  imports: [CommonModule, RouterModule.forChild(routes)],
})
export class TeacherScreenModule {}
