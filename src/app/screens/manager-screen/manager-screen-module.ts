import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ManagerScreen } from './manager-screen';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'manager',
    pathMatch: 'full',
  },
  {
    path: '',
    component: ManagerScreen,
  },
];

@NgModule({
  declarations: [ManagerScreen],
  imports: [CommonModule, RouterModule.forChild(routes)],
})
export class ManagerScreenModule {}
