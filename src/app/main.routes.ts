import { Routes } from '@angular/router';

export const mainRoutes: Routes = [
  {
    path: 'markets',
    loadComponent: () => import('./layouts/markets/markets.layout').then((m) => m.MarketsLayout),
    loadChildren: () => import('./market.routes').then((m) => m.marketRoutes),
  },
  {
    path: 'portfolio',
    loadComponent: () => import('./pages/portfolio/portfolio.page').then((m) => m.PortfolioPage),
    title: 'Portfolio',
  },
  {
    path: 'orders',
    loadComponent: () => import('./pages/orders/orders.page').then((m) => m.OrdersPage),
    title: 'Orders',
  },
  {
    path: 'settings',
    loadComponent: () => import('./layouts/settings/settings.layout').then((m) => m.SettingsLayout),
    loadChildren: () => import('./settings.routes').then((m) => m.settingsRoutes),
  },
  { path: '', pathMatch: 'full', redirectTo: 'markets' },
];