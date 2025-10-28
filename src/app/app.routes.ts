import { Routes } from '@angular/router';

import { NotFound } from './not-found/not-found';
import { Layout } from './layout/layout';
import { authGuard } from './core/auth-guard';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      {
        path: 'teacher',
        loadChildren: () =>
          import('./screens/teacher-screen/teacher-screen-module').then(
            (m) => m.TeacherScreenModule
          ),
        canActivate: [authGuard],
      },
      {
        path: 'student',
        loadChildren: () =>
          import('./screens/student-screen/student-screen-module').then(
            (m) => m.StudentScreenModule
          ),
      },
      {
        path: 'manager',
        loadChildren: () =>
          import('./screens/manager-screen/manager-screen-module').then(
            (m) => m.ManagerScreenModule
          ),
      },
      {
        path: 'director',
        loadChildren: () =>
          import('./screens/director-screen/director-screen-module').then(
            (m) => m.DirectorScreenModule
          ),
      },
    ],
  },
  { path: '**', component: NotFound },
];
