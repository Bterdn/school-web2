import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TeacherScreen } from './teacher-screen';
import { RouterModule, Routes } from '@angular/router';
import { AddAttendance } from './add-attendance/add-attendance';
import { AddLesson } from './add-lesson/add-lesson';
import { AddSchedule } from './add-schedule/add-schedule';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'add-lesson',
    pathMatch: 'full',
  },
  {
    path: 'add-lesson',
    component: TeacherScreen,
  },
  { path: 'add-attendance', component: AddAttendance },
  { path: 'add-lesson', component: AddLesson },
  { path: ' add-schedule', component: AddSchedule },
];

@NgModule({
  declarations: [TeacherScreen],
  imports: [CommonModule, RouterModule.forChild(routes)],
})
export class TeacherScreenModule {}
