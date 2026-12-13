import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { injectDeviceId, MOGTRADE_BASE_URL } from '../tokens';

export function apiBaseInterceptor(): HttpInterceptorFn {
  return (req, next) => {
    if (req.url.startsWith('/api')) {
      const base = inject(MOGTRADE_BASE_URL);
      const url = new URL(req.url, base);
      const deviceId = injectDeviceId();

      return next(
        req.clone({
          url: url.toString(),
          setHeaders: { 'x-d-id': deviceId },
          withCredentials: true,
        }),
      );
    }
    return next(req);
  };
}
