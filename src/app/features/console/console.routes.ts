import { Routes } from '@angular/router';

export const consoleRoutes: Routes = [
  {
    path: 'dashboard',
    title: $localize`Dashboard - Console`,
    loadComponent: () =>
      import('./dashboard/dashboard.page').then((m) => m.DashboardPage),
  },
  {
    path: 'orders',
    title: $localize`Orders - Console`,
    loadComponent: () =>
      import('./orders/orders.page').then((m) => m.OrdersPage),
  },
  {
    path: 'portfolio',
    title: $localize`Portfolio - Console`,
    loadComponent: () =>
      import('./portfolio/portfolio.page').then((m) => m.PortfolioPage),
  },
  {
    path: 'wallet',
    title: $localize`Wallet - Console`,
    loadComponent: () =>
      import('./wallet/wallet.page').then((m) => m.WalletPage),
  },
  {
    path: 'settings',
    title: $localize`Settings - Console`,
    loadComponent: () =>
      import('./settings/settings.page').then((m) => m.SettingsPage),
  },
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'dashboard',
  },
];