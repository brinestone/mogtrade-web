import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, concatMap, throwError } from 'rxjs';
import { AuthService } from '../services';
import { injectDeviceId, MOGTRADE_BASE_URL } from '../tokens';

export function apiBaseInterceptor(): HttpInterceptorFn {
  return (req, next) => {
    if (req.url.startsWith('/api')) {
      const base = inject(MOGTRADE_BASE_URL);
      const url = new URL(req.url, base);
      const authService = inject(AuthService);
      const deviceId = injectDeviceId();
      return next(
        req.clone({ url: url.toString(), withCredentials: req.url.endsWith('/auth/refresh') }),
      ).pipe(
        catchError((e: HttpErrorResponse) => {
          if (
            e.status == 401 &&
            !['/auth/login/credential', '/auth/refresh', '/auth/register/credential'].every((i) =>
              req.url.endsWith(i),
            )
          ) {
            return authService
              .rotateAccessToken({
                headers: {
                  'x-d-id': deviceId,
                },
              })
              .pipe(concatMap(() => next(req)));
          }
          return throwError(() => e);
        }),
      );
    }
    return next(req);
  };
}
