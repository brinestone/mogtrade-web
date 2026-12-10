import { Injectable, signal, computed, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';

export type SupportedLocale = 'en-US' | 'es' | 'fr';

export interface LocaleInfo {
  code: SupportedLocale;
  label: string;
  nativeLabel: string;
  direction: 'ltr' | 'rtl';
  flag: string;
}

export const SUPPORTED_LOCALES: readonly LocaleInfo[] = [
  {
    flag: '/img/us.png',
    code: 'en-US',
    label: 'English',
    nativeLabel: 'English',
    direction: 'ltr',
  },
  { flag: '/img/es.png', code: 'es', label: 'Spanish', nativeLabel: 'Español', direction: 'ltr' },
  { flag: '/img/fr.png', code: 'fr', label: 'French', nativeLabel: 'Français', direction: 'ltr' },
] as const;

const LOCALE_STORAGE_KEY = 'mogtrade.locale';
const DEFAULT_LOCALE: SupportedLocale = 'en-US';

@Injectable({ providedIn: 'root' })
export class LocaleService {
  private readonly document = inject(DOCUMENT);

  private readonly _currentLocale = signal<SupportedLocale>(this.getInitialLocale());

  readonly currentLocale = this._currentLocale.asReadonly();

  readonly currentLocaleInfo = computed(
    () => SUPPORTED_LOCALES.find((l) => l.code === this._currentLocale()) ?? SUPPORTED_LOCALES[0],
  );

  readonly availableLocales = SUPPORTED_LOCALES;

  readonly isRTL = computed(() => this.currentLocaleInfo().direction === 'rtl');

  private getInitialLocale(): SupportedLocale {
    if (typeof window !== 'undefined' && window.localStorage) {
      const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY) as SupportedLocale | null;
      if (stored && SUPPORTED_LOCALES.some((l) => l.code === stored)) {
        return stored;
      }

      const browserLang = navigator.language.split('-')[0];
      const matched = SUPPORTED_LOCALES.find((l) => l.code.startsWith(browserLang));
      if (matched) {
        return matched.code;
      }
    }
    return DEFAULT_LOCALE;
  }

  setLocale(locale: SupportedLocale): void {
    if (!SUPPORTED_LOCALES.some((l) => l.code === locale)) {
      console.warn(`Locale ${locale} is not supported`);
      return;
    }

    this._currentLocale.set(locale);

    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    }

    this.document.documentElement.lang = locale;
    this.document.documentElement.dir = this.currentLocaleInfo().direction;

    window.location.reload();
  }

  getLocaleForBuild(): SupportedLocale {
    return this._currentLocale();
  }
}
