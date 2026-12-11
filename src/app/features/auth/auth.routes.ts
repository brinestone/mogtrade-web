import { Routes } from '@angular/router';

export const authRoutes: Routes = [
  {
    title: 'Login to your Mogtrade Account - MogTrade',
    path: 'login',
    loadChildren: () => import('./login/login.page').then((m) => m.LoginPage),
  },
  { path: '', pathMatch: 'full', redirectTo: 'login' },
];
