// header.component.ts
import { Component, inject } from '@angular/core';
import { AuthService } from '../auth.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  template: `
    <header style="padding: 1rem; background: #eee; display: flex; justify-content: space-between;">
      <div>My App</div>
      @if (authService.isLoggedIn()) {
        <div>
          Welcome, <strong>{{ authService.username() }} </strong>
          <button (click)="authService.logout()">Logout</button>
        </div>
      } @else {
        <a routerLink="/login">Login</a>
      }
    </header>
  `,
})
export class HeaderComponent {
  authService = inject(AuthService);
}
