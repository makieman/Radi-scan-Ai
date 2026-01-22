import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { UserRole } from '../../services/types';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  loginForm = this.fb.group({
    email: ['markmaranga@gmail.com', [Validators.required, Validators.email]],
    password: ['password', [Validators.required, Validators.minLength(6)]],
    role: ['Doctor' as UserRole, Validators.required],
  });

  submitLogin() {
    if (this.loginForm.valid) {
      const role = this.loginForm.value.role as UserRole;
      this.authService.login(role);
      const path = role === 'Radiologist' ? '/radiologist' : '/doctor';
      this.router.navigate([path]);
    }
  }
}
