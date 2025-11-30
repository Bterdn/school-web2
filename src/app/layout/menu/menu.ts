import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-menu',
  imports: [],
  templateUrl: './menu.html',
})
export class Menu {
  menu: any[] = [
    // {
    //   name: 'хичээл',
    //   path: 'teacher/lesson',
    //   role: 1,
    // },
    // {
    //   name: 'Ирц',
    //   path: 'teacher/'
    // },
  ];
  constructor(private router: Router) {}

  onLog() {
    localStorage.clear();
    this.router.navigateByUrl('login');
  }
}
