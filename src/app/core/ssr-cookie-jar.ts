import { inject, Injectable, REQUEST, RESPONSE_INIT } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SsrCookieJar {
  private readonly request = inject(REQUEST, { optional: true });
  private readonly responseInit = inject(RESPONSE_INIT, { optional: true });
  private readonly jar = new Map<string, string>();
  private initialized = false;
  private ensureInitialized() {
    if (this.initialized) return;
    this.initialized = true;

    const rawCookie = this.request?.headers.get('cookie');
    if (!rawCookie) return;

    for (const part of rawCookie.split(';')) {
      const trimmed = part.trim();
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx > 0) {
        this.jar.set(trimmed.slice(0, eqIdx).trim(), trimmed.slice(eqIdx + 1).trim());
      }
    }
  }

  recordSetCookies(setCookieHeaders: string[]) {
    this.ensureInitialized();

    if (setCookieHeaders.length === 0) return;

    if (this.responseInit)
      if (!this.responseInit.headers || !(this.responseInit.headers instanceof Headers)) {
        this.responseInit.headers = new Headers(this.responseInit.headers ?? undefined);
      }

    for (const header of setCookieHeaders) {
      if (this.responseInit?.headers instanceof Headers) {
        this.responseInit.headers.append('Set-Cookie', header);
      }

      const pair = header.split(';')[0]?.trim();
      if (!pair) continue;
      const eqIdx = pair.indexOf('=');
      if (eqIdx > 0) {
        const name = pair.slice(0, eqIdx).trim();
        const value = pair.slice(eqIdx + 1).trim();
        if (value === '' || /Max-Age=0/i.test(header)) {
          this.jar.delete(name);
        } else {
          this.jar.set(name, value);
        }
      }
    }
  }

  getCookieHeader() {
    this.ensureInitialized();
    if (this.jar.size === 0) return null;
    return Array.from(this.jar.entries())
      .map(([k, v]) => `${k}=${v}`)
      .join('; ');
  }
}
