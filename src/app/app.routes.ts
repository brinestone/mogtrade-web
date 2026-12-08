import { Routes } from '@angular/router';
import { signedInGuard } from './guards/auth/signed-in-guard';

const requireSignedIn = signedInGuard('/auth/login');
export const routes: Routes = [];
