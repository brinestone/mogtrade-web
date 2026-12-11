import { Routes } from '@angular/router';

export const authRoutes: Routes = [
  {
    title: 'Login to your Mogtrade Account - MogTrade',
    path: 'login',
    loadComponent: () => import('./login/login.page').then((m) => m.LoginPage),
  },
  {
    title: 'Join us Today - MogTrade',
    path: 'register',
    loadComponent: () => import('./register/register.page').then((m) => m.RegisterPage),
  },
  { path: '', pathMatch: 'full', redirectTo: 'login' },
];
