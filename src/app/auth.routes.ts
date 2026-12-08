import { Routes } from '@angular/router';
import { anonymousGuard } from './guards/auth/anonymous-guard';

const requireAnonymous = anonymousGuard('/console');

export const authRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./layouts/auth/auth.layout').then((m) => m.AuthLayout),
    children: [
      {
        path: 'login',
        canActivate: [requireAnonymous],
        title: 'Sign in to your Account',
        loadComponent: () => import('./pages/auth/login/login.page').then((m) => m.LoginPage),
      },
      {
        path: 'signup',
        canActivate: [requireAnonymous],
        title: 'Create Your Account',
        loadComponent: () => import('./pages/auth/signup/signup.page').then((m) => m.SignupPage),
      },
      {
        path: 'password-reset',
        canActivate: [requireAnonymous],
        children: [
          {
            path: '',
            title: 'Reset Your Password',
            loadComponent: () => import('./pages/auth/password-reset/request-reset.page').then((m) => m.RequestResetPage),
          },
          {
            path: 'sent',
            title: 'Check Your Email',
            loadComponent: () => import('./pages/auth/password-reset/reset-sent.page').then((m) => m.ResetSentPage),
          },
          {
            path: 'confirm',
            title: 'Verify Reset Token',
            loadComponent: () => import('./pages/auth/password-reset/confirm-reset.page').then((m) => m.ConfirmResetPage),
          },
          {
            path: 'new',
            title: 'Set New Password',
            loadComponent: () => import('./pages/auth/password-reset/new-password.page').then((m) => m.NewPasswordPage),
          },
        ],
      },
      { path: '', pathMatch: 'full', redirectTo: 'login' },
    ],
  },
];