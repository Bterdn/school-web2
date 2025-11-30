import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { Router } from '@angular/router';
import { Password } from 'primeng/password';

@Component({
  selector: 'app-login',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './login.html',
})
export class Login {
  checkAuth: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
    this.checkAuth = this.fb.group({
      email: [''],
      Password: [''],
    });
  }

  onLogin() {
    this.router.navigate(['teacher']);
  }
}
