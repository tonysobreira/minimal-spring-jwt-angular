import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core'; // ← if you had this
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { routes } from './app.routes';
import { authInterceptor } from './auth.interceptor';
import { provideZonelessChangeDetection } from '@angular/core'; // ← add/replace here

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(), // ← this enables zoneless
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor])),
  ],
};
