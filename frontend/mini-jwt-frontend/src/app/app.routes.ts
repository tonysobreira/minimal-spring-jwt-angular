import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { UsersComponent } from './users/users.component';
import { authGuard } from './auth.guard'; // ← import the guard

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },

  {
    path: 'login',
    component: LoginComponent,
  },

  {
    path: 'users',
    component: UsersComponent,
    canActivate: [authGuard], // ← use the guard here
  },

  // Optional: catch-all redirect to login (or 404 page)
  {
    path: '**',
    redirectTo: '/login',
  },
];
