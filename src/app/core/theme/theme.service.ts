import { Injectable, signal, computed, inject, PLATFORM_ID } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';

export type ThemeMode = 'light' | 'dark' | 'system';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  private readonly STORAGE_KEY = 'mogtrade.theme';
  private readonly MEDIA_QUERY = '(prefers-color-scheme: dark)';

  private readonly _mode = signal<ThemeMode>(this.getInitialMode());
  readonly mode = this._mode.asReadonly();

  // Computed theme that safely handles prerendering
  readonly resolvedTheme = computed(() => {
    const mode = this._mode();
    if (mode !== 'system') {
      return mode;
    }
    
    // During prerendering or if matchMedia unavailable, default to light
    if (!this.isBrowser || typeof window === 'undefined') {
      return 'light';
    }
    
    // Check if matchMedia is available and safe to call
    try {
      const matchMedia = window.matchMedia;
      if (typeof matchMedia !== 'function') {
        return 'light';
      }
      const mediaQueryList = matchMedia(this.MEDIA_QUERY);
      if (!mediaQueryList || typeof mediaQueryList.matches !== 'boolean') {
        return 'light';
      }
      return mediaQueryList.matches ? 'dark' : 'light';
    } catch {
      // Any error during prerendering - default to light
      return 'light';
    }
  });

  readonly isDark = computed(() => this.resolvedTheme() === 'dark');

  private getInitialMode(): ThemeMode {
    if (this.isBrowser && typeof window !== 'undefined' && window.localStorage) {
      try {
        const stored = window.localStorage.getItem(this.STORAGE_KEY) as ThemeMode | null;
        if (stored && ['light', 'dark', 'system'].includes(stored)) {
          return stored;
        }
      } catch {
        // Ignore localStorage errors
      }
    }
    return 'system';
  }

  setMode(mode: ThemeMode): void {
    this._mode.set(mode);
    if (this.isBrowser && typeof window !== 'undefined' && window.localStorage) {
      try {
        window.localStorage.setItem(this.STORAGE_KEY, mode);
      } catch {
        // Ignore localStorage errors
      }
    }
  }

  toggleTheme(): void {
    const current = this._mode();
    const next: ThemeMode = current === 'light' ? 'dark' : current === 'dark' ? 'system' : 'light';
    this.setMode(next);
  }

  // Apply theme to document - call from component's ngOnInit
  applyTheme(): void {
    if (!this.isBrowser) return;
    
    try {
      const theme = this.resolvedTheme();
      this.document.documentElement.classList.toggle('dark', theme === 'dark');
      this.document.documentElement.setAttribute('data-theme', theme);
    } catch {
      // Ignore errors
    }
  }

  // Listen for system theme changes (only in real browser)
  initSystemThemeListener(): (() => void) | void {
    if (!this.isBrowser || typeof window === 'undefined' || !window.matchMedia) return;
    
    try {
      const mediaQuery = window.matchMedia(this.MEDIA_QUERY);
      const handler = (e: MediaQueryListEvent) => {
        if (this._mode() === 'system') {
          this.document.documentElement.classList.toggle('dark', e.matches);
          this.document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light');
        }
      };
      mediaQuery.addEventListener?.('change', handler);
      return () => mediaQuery.removeEventListener?.('change', handler);
    } catch {
      return () => {};
    }
  }
}