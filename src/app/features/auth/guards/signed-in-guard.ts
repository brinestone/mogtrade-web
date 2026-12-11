import { CanActivateFn } from '@angular/router';

export const signedInGuard: (redirect: string) => CanActivateFn =
  (redirect: string) => (route, state) => {

    return true;
  };
