import { Routes } from '@angular/router';
import { provideAuthState } from './features/auth/store';

export const routes: Routes = [
  {
    path: 'auth',
    providers: [provideAuthState()],
    loadComponent: () => import('./features/auth').then((m) => m.Layout),
    loadChildren: () => import('./features/auth').then((m) => m.authRoutes),
  },
  {
    path: '',
    providers: [provideAuthState()],
    pathMatch: 'full',
    title: 'MogTrade - Intelligent & seamless trading',
    loadComponent: () => import('./features/landing/landing.page').then((m) => m.LandingPage),
  },
];
