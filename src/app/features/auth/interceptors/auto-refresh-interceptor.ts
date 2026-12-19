import { isPlatformBrowser, isPlatformServer } from '@angular/common';
import {
  HttpContextToken,
  HttpErrorResponse,
  HttpEvent,
  HttpInterceptorFn,
  HttpResponse,
} from '@angular/common/http';
import { inject, PLATFORM_ID } from '@angular/core';
import { SsrCookieJar } from '@app/core/ssr-cookie-jar';
import { AuthService } from '@mogtrade/sdk/services';
import { Store } from '@ngxs/store';
import { catchError, from, map, Observable, retry, switchMap, tap, throwError, timer } from 'rxjs';
import { environment } from 'src/environments/environment';
import { SignedOut } from '../store';
import { isSignedIn } from '../store/selectors';

const REFRESH_ATTEMPTED = new HttpContextToken<boolean>(() => false);
const REFRESH_PATH = '/api/v1/auth/refresh';
const refreshSkipList = ['/auth/refresh', '/auth/logout', '/auth/login/credential'];

function shouldSkipRefresh(url: string): boolean {
  try {
    const parsed = new URL(url, environment.apiOrigin);
    return refreshSkipList.some((i) => parsed.pathname.endsWith(i));
  } catch {
    return refreshSkipList.some((i) => url.endsWith(i));
  }
}

function extractFetchSetCookieHeaders(headers: Headers): string[] {
  const withGetSetCookie = headers as Headers & { getSetCookie?: () => string[] };
  if (typeof withGetSetCookie.getSetCookie === 'function') {
    return withGetSetCookie.getSetCookie();
  }

  const combined = headers.get('set-cookie');
  if (!combined) return [];

  // Fallback for runtimes without getSetCookie(): split on comma only before a new cookie "name="
  return combined.split(/,(?=\s*[^;=,\s]+=)/g).map((part) => part.trim());
}

function extractHttpResponseSetCookieHeaders(response: HttpResponse<unknown>): string[] {
  const rawHeaders = response.headers as unknown as { getAll?: (name: string) => string[] | null };
  if (typeof rawHeaders.getAll === 'function') {
    return rawHeaders.getAll('Set-Cookie') ?? [];
  }
  const single = response.headers.get('Set-Cookie');
  return single ? [single] : [];
}

function refreshTokenWithFetchOnServer(cookieJar: SsrCookieJar): Observable<void> {
  const refreshUrl = new URL(REFRESH_PATH, environment.apiOrigin).toString();
  const cookieHeader = cookieJar.getCookieHeader();

  const headers = new Headers();
  if (cookieHeader) {
    headers.set('Cookie', cookieHeader);
  }

  return from(
    fetch(refreshUrl, {
      method: 'GET', // adjust to 'GET' or 'PUT' if your endpoint uses a different verb
      headers,
    }),
  ).pipe(
    switchMap(async (res) => {
      cookieJar.recordSetCookies(extractFetchSetCookieHeaders(res.headers));

      if (!res.ok) {
        throw new HttpErrorResponse({
          status: res.status,
          statusText: res.statusText,
          url: refreshUrl,
          error: await res.text().catch(() => null),
        });
      }
    }),
    map(() => void 0),
  );
}

export const autoRefreshInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith(environment.apiOrigin)) {
    return next(req);
  }

  const store = inject(Store);
  const platform = inject(PLATFORM_ID);
  const skipRefresh = shouldSkipRefresh(req.url) || req.context.get(REFRESH_ATTEMPTED);

  if (isPlatformBrowser(platform)) {
    const authService = inject(AuthService);

    return next(req).pipe(
      catchError((e: HttpErrorResponse) => {
        if (!skipRefresh && e.status === 401 && store.selectSnapshot(isSignedIn)) {
          return authService.rotateAccessToken().pipe(
            retry({
              count: 3,
              delay: (error: HttpErrorResponse, retryCount) => {
                if (error.status === 500 || error.status === 0) {
                  return timer(Math.pow(2, retryCount - 1) * 1000);
                }
                return throwError(() => error);
              },
            }),
            switchMap(() => {
              const markedReq = req.clone({
                context: req.context.set(REFRESH_ATTEMPTED, true),
              });
              return next(markedReq);
            }),
            catchError((e2: HttpErrorResponse) => {
              if (e2.status === 401 || e2.status === 403) {
                store.dispatch(SignedOut);
              }
              return throwError(() => e2);
            }),
          );
        }
        return throwError(() => e);
      }),
    );
  }

  if (isPlatformServer(platform)) {
    const cookieJar = inject(SsrCookieJar);
    const cookieHeader = cookieJar.getCookieHeader();

    const serverReq = cookieHeader
      ? req.clone({
          withCredentials: true,
          setHeaders: { Cookie: cookieHeader },
        })
      : req.clone({ withCredentials: true });

    return next(serverReq).pipe(
      tap((event: HttpEvent<unknown>) => {
        if (event instanceof HttpResponse) {
          cookieJar.recordSetCookies(extractHttpResponseSetCookieHeaders(event));
        }
      }),
      catchError((e: HttpErrorResponse) => {
        if (
          !skipRefresh &&
          e.status === 401 &&
          store.selectSnapshot(isSignedIn) &&
          cookieJar.getCookieHeader()
        ) {
          return refreshTokenWithFetchOnServer(cookieJar).pipe(
            switchMap(() => {
              const updatedCookie = cookieJar.getCookieHeader();
              const retryReq = serverReq.clone({
                context: serverReq.context.set(REFRESH_ATTEMPTED, true),
                ...(updatedCookie ? { setHeaders: { Cookie: updatedCookie } } : {}),
              });

              return next(retryReq).pipe(
                tap((retryEvent: HttpEvent<unknown>) => {
                  if (retryEvent instanceof HttpResponse) {
                    cookieJar.recordSetCookies(extractHttpResponseSetCookieHeaders(retryEvent));
                  }
                }),
              );
            }),
            catchError((e2: HttpErrorResponse) => throwError(() => e2)),
          );
        }
        return throwError(() => e);
      }),
    );
  }

  return next(req);
};
