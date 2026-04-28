import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ReactiveFormsModule, UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';

import { AuthService } from '../services/auth.service';
import { ToastComponent } from '../shared/toast/toast.component';
import { ToastService } from '../shared/toast/toast.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  imports: [CommonModule, ReactiveFormsModule, ToastComponent],
})
export class LoginComponent implements OnInit {
  private auth = inject(AuthService);
  private formBuilder = inject(UntypedFormBuilder);
  private router = inject(Router);
  private toast = inject(ToastService);

  loginForm: UntypedFormGroup;
  email = new UntypedFormControl('', [
    Validators.email,
    Validators.required,
    Validators.minLength(3),
    Validators.maxLength(100)
  ]);
  password = new UntypedFormControl('', [
    Validators.required,
    Validators.minLength(6)
  ]);

  constructor() {
    this.loginForm = this.formBuilder.group({
      email: this.email,
      password: this.password
    });
  }

  ngOnInit(): void {
    if (this.auth.loggedIn()) {
      this.router.navigate(['/']);
    }
  }

  setClassEmail(): object {
    return { 'has-danger': !this.email.pristine && !this.email.valid };
  }

  setClassPassword(): object {
    return { 'has-danger': !this.password.pristine && !this.password.valid };
  }

  login(): void {
    if (this.loginForm.value.email === 'admin@gmail.com') {
      this.toast.setMessage('Use Admin Login button for admin access', 'danger');
      return;
    }
    this.auth.login(this.loginForm.value);
  }

  adminLogin(): void {
    if (this.loginForm.value.email === 'admin@gmail.com') {
      this.auth.login(this.loginForm.value);
    } else {
      this.toast.setMessage('Only admin can use this login', 'danger');
    }
  }

}
