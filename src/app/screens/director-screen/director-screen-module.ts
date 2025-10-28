import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DirectorScreen } from './director-screen';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'director',
    pathMatch: 'full',
  },
  {
    path: '',
    component: DirectorScreen,
  },
];

@NgModule({
  declarations: [DirectorScreen],
  imports: [CommonModule, RouterModule.forChild(routes)],
})
export class DirectorScreenModule {}
