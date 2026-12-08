import { Routes } from '@angular/router';

export const settingsRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./layouts/settings/settings.layout').then((m) => m.SettingsLayout),
    children: [
      {
        path: 'profile',
        title: 'Profile Settings',
        loadComponent: () => import('./pages/settings/profile/profile.page').then((m) => m.ProfilePage),
      },
      {
        path: 'security',
        title: 'Security Settings',
        loadComponent: () => import('./pages/settings/security/security.page').then((m) => m.SecurityPage),
      },
      {
        path: 'kyc',
        title: 'Identity Verification',
        loadComponent: () => import('./pages/settings/kyc/kyc.page').then((m) => m.KycPage),
      },
      {
        path: 'payment',
        title: 'Payment Methods',
        loadComponent: () => import('./pages/settings/payment/payment.page').then((m) => m.PaymentPage),
      },
      { path: '', pathMatch: 'full', redirectTo: 'profile' },
    ],
  },
];