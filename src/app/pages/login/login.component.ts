import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { DefaultLoginLayoutComponent } from '../../components/default-login-layout/default-login-layout.component';
import { PrimaryInputComponent } from '../../components/primary-input/primary-input.component';
import { AuthService } from '../../services/auth.service';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, DefaultLoginLayoutComponent, PrimaryInputComponent],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  fb = inject(FormBuilder);
  router = inject(Router);
  auth = inject(AuthService);
  loading = false;

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  async submit(){
    if (this.loginForm.invalid || this.loading) return;
    this.loading = true;
    const { email, password } = this.loginForm.getRawValue();
    this.auth.login(email!, password!).subscribe({
      next: async ({ token }) => {
        await this.auth.afterLogin(token);
        this.router.navigate(['/']);   // cai na shell
      },
      error: _ => { alert('Credenciais inválidas'); this.loading = false; }
    });
  }

  navigate(){
    alert('Em breve: cadastro!');
  }
}
