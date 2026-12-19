import { Routes } from '@angular/router';
import { provideAuthState } from './features/auth/store';
import { signedInGuard } from './features/auth/guards/signed-in-guard';

const requireSignedIn = signedInGuard('/auth/login');
export const routes: Routes = [
  {
    path: 'auth',
    providers: [provideAuthState()],
    loadComponent: () => import('./features/auth').then((m) => m.Layout),
    loadChildren: () => import('./features/auth').then((m) => m.authRoutes),
  },
  {
    path: 'console',
    canActivate: [requireSignedIn],
    canActivateChild: [requireSignedIn],
    providers: [provideAuthState()],
    loadComponent: () =>
      import('./features/console/console-layout/console-layout.layout').then(
        (m) => m.ConsoleLayoutLayout,
      ),
    loadChildren: () => import('./features/console/console.routes').then((m) => m.consoleRoutes),
  },
  {
    path: '',
    providers: [provideAuthState()],
    pathMatch: 'full',
    title: 'MogTrade - Intelligent & seamless trading',
    loadComponent: () => import('./features/landing/landing.page').then((m) => m.LandingPage),
  },
];
