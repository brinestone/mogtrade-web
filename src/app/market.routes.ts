import { Routes } from '@angular/router';

export const marketRoutes: Routes = [
  {
    path: 'overview',
    title: 'Market Overview',
    loadComponent: () => import('./pages/markets/overview/overview.page').then((m) => m.OverviewPage),
  },
  {
    path: 'watchlists',
    title: 'Watchlists',
    loadComponent: () => import('./pages/markets/watchlists/watchlists.page').then((m) => m.WatchlistsPage),
  },
  {
    path: 'trade',
    title: 'Trade',
    loadComponent: () => import('./pages/markets/trade/trade.page').then((m) => m.TradePage),
  },
  { path: '', pathMatch: 'full', redirectTo: 'overview' },
];