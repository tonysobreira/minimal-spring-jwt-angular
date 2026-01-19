import { Component, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { AuthService } from '../auth.service';
import { HeaderComponent } from "../header/header.component"; // ← import

interface User {
  id: number;
  username: string;
  roles: string[];
}

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, HeaderComponent],
  template: `
    <!-- <strong>Logged in as: {{ authService.username() }}</strong> -->
     <app-header></app-header>
    <h2>Users (must be logged in)</h2>
    <!-- <button (click)="logout()">Logout</button> -->
    <button (click)="loadUsers()">Refresh Users</button>

    @if (loading()) {
      <p>Loading...</p>
    } @else if (error()) {
      <p style="color: red;">{{ error() }}</p>
    } @else {
      <ul>
        @for (user of users(); track user.id) {
          <li>{{ user.username }} → {{ user.roles.join(', ') }}</li>
        }
      </ul>
    }

    @if (adminMessage(); as msg) {
      <p>Message from admin endpoint: {{ msg }}</p>
    } @else {
      <p>Loading...</p>
    }
  `,
})
export class UsersComponent {
  private http = inject(HttpClient);
  authService = inject(AuthService); // ← inject here

  users = signal<User[]>([]);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);
  adminMessage = signal<string>('');

  constructor() {
    // Optional: load automatically on init
    this.loadUsers();
    this.loadAdminMessage();
  }

  loadUsers() {
    this.loading.set(true);
    this.error.set(null);

    this.http.get<User[]>('http://localhost:8080/api/users').subscribe({
      next: (data) => {
        this.users.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.error.set('Failed to load users');
        this.loading.set(false);
      },
    });
  }

  loadAdminMessage() {
    this.loading.set(true);
    this.error.set(null);

    this.http.get<string>('http://localhost:8080/api/admin/admin-only').subscribe({
      next: (data: any) => {
        this.adminMessage.set(data.message);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Admin endpoint error:', err);
        // this.error.set('Failed to load admin message: ' + (err.message || err.status));
        this.loading.set(false);
      },
    });
  }

  logout() {
    localStorage.removeItem('token');
    window.location.href = '/login';
  }
}
