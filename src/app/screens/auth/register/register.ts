import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  ɵInternalFormsSharedModule,
} from '@angular/forms';
import { Router } from '@angular/router';
import { Password } from 'primeng/password';

@Component({
  selector: 'app-register',
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule, FormsModule],
  templateUrl: './register.html',
})
export class Register {
  createUser: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
    this.createUser = this.fb.group({
      name: [''],
      role: [''],
      email: [''],
      class: [''],
      password: [''],
    });
  }

  onRegister() {
    alert('амжилттай бүртгүүллээ');
    this.router.navigate(['login']);
  }
}
