import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentScreen } from './student-screen';
import { RouterModule, Routes } from '@angular/router';
import { Attendance } from './attendance/attendance';
import { LessSchedule } from './less-schedule/less-schedule';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'lesson',
    pathMatch: 'full',
  },
  {
    path: 'lesson',
    component: StudentScreen,
  },
  { path: 'attendance', component: Attendance },
  { path: 'lesson-schedule', component: LessSchedule },
];

@NgModule({
  declarations: [StudentScreen],
  imports: [CommonModule, RouterModule.forChild(routes)],
})
export class StudentScreenModule {}
