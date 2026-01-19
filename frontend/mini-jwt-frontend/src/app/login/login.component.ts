import { Component, signal, inject, effect } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../auth.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div
      style="max-width: 400px; margin: 80px auto; padding: 30px; border: 1px solid #ddd; border-radius: 8px;"
    >
      <h2>Login</h2>

      <div style="margin-bottom: 20px;">
        <input
          [ngModel]="username()"
          (ngModelChange)="username.set($event)"
          placeholder="Username"
          style="width: 100%; padding: 10px; margin-bottom: 10px;"
        />
        <input
          type="password"
          [ngModel]="password()"
          (ngModelChange)="password.set($event)"
          placeholder="Password"
          style="width: 100%; padding: 10px;"
        />
      </div>

      <button
        (click)="login()"
        [disabled]="isLoggingIn()"
        style="width: 100%; padding: 12px; background: #007bff; color: white; border: none; border-radius: 4px; cursor: pointer;"
      >
        {{ isLoggingIn() ? 'Logging in...' : 'Login' }}
      </button>

      @if (error()) {
        <p style="color: red; margin-top: 15px; text-align: center;">
          {{ error() }}
        </p>
      }

      @if (debugMessage()) {
        <p style="margin-top: 15px; color: #555; font-size: 0.9em;">
          {{ debugMessage() }}
        </p>
      }

      <p style="margin-top: 20px; text-align: center; color: #666;">
        Test accounts:<br />
        admin / admin123<br />
        user / user123
      </p>
    </div>
  `,
})
export class LoginComponent {
  username = signal<string>('');
  password = signal<string>('');
  error = signal<string | null>(null);
  isLoggingIn = signal<boolean>(false);
  debugMessage = signal<string>('');

  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  constructor() {
    // Debug: watch when logged-in state changes
    effect(() => {
      if (this.authService.isLoggedIn()) {
        this.debugMessage.set('AuthService reports: logged in → attempting navigation');
      }
    });
  }

  login() {
    const user = this.username().trim();
    const pass = this.password().trim();

    if (!user || !pass) {
      this.error.set('Username and password are required');
      return;
    }

    this.isLoggingIn.set(true);
    this.error.set(null);
    this.debugMessage.set('Login request sent...');

    this.authService.login(user, pass).subscribe({
      next: (response) => {
        this.debugMessage.set('Login success – token received. Navigating...');
        console.log('Login success – token:', response.token.substring(0, 20) + '...');

        // Get returnUrl **right now**
        let returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') || '/users';
        console.log('Target URL:', returnUrl);

        // Try navigation
        this.router.navigateByUrl(returnUrl).then((success) => {
          if (success) {
            this.debugMessage.set(`Navigation to ${returnUrl} succeeded`);
            // Clean query params from URL bar
            window.history.replaceState({}, '', window.location.pathname);
          } else {
            this.debugMessage.set(`Navigation to ${returnUrl} failed (guard?)`);
            console.warn('Navigation returned false – probably blocked by guard');
          }
        });
      },
      error: (err) => {
        console.error('Login HTTP error:', err);
        this.isLoggingIn.set(false);

        if (err.status === 401 || err.status === 403) {
          this.error.set('Invalid username or password');
        } else if (err.status === 0) {
          this.error.set('Cannot reach backend (CORS / server down?)');
        } else {
          this.error.set(`Error ${err.status}: ${err.statusText || 'Unknown'}`);
        }

        this.debugMessage.set('Login failed');
      },
      complete: () => {
        this.isLoggingIn.set(false);
      },
    });
  }
}
