import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { isSignedIn } from '../store/selectors';
import { AuthService } from '@mogtrade/sdk/services';
import { catchError, map, of, throwError } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';

export const signedInGuard: (redirect: string) => CanActivateFn =
  (redirect: string) => (route, state) => {
    const platform = inject(PLATFORM_ID);
    const router = inject(Router);
    const tree = router.createUrlTree([redirect], {
      queryParams: { continue: encodeURIComponent(state.url) },
      queryParamsHandling: 'merge',
    });
    if (isPlatformBrowser(platform)) {
      const store = inject(Store);
      const signedIn = store.selectSnapshot(isSignedIn);
      return signedIn ? true : tree;
    } else {
      const authService = inject(AuthService);
      return authService.getMe().pipe(
        map(() => true),
        catchError((e: HttpErrorResponse) => {
          if (e.status == 401) return of(tree);
          return throwError(() => e);
        }),
      );
    }
  };
