import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'auth',
    loadComponent: () => import('./features/auth').then((m) => m.Layout),
    loadChildren: () => import('./features/auth').then((m) => m.authRoutes),
  },
  {
    path: '',
    pathMatch: 'full',
    title: 'MogTrade - Intelligent & seamless trading',
    loadComponent: () => import('./features/landing/landing.page').then((m) => m.LandingPage),
  },
];
