import { Component, computed, inject, input } from '@angular/core';
import { LocaleService, SUPPORTED_LOCALES, SupportedLocale } from '@app/core/i18n/locale.service';
import { BrnButtonConfig, HlmButton } from '@spartan-ng/helm/button';
import {
  HlmDropdownMenu,
  HlmDropdownMenuCheckbox,
  HlmDropdownMenuCheckboxIndicator,
  HlmDropdownMenuGroup,
  HlmDropdownMenuTrigger,
} from '@spartan-ng/helm/dropdown-menu';

@Component({
  imports: [
    HlmDropdownMenu,
    HlmDropdownMenuTrigger,
    HlmDropdownMenuCheckbox,
    HlmDropdownMenuCheckboxIndicator,
    HlmDropdownMenuGroup,
    HlmButton,
  ],
  selector: 'mt-locale-switcher',
  styleUrl: './locale-switcher.scss',
  templateUrl: './locale-switcher.html',
})
export class LocaleSwitcher {
  readonly size = input<'sm' | 'lg'>('sm');
  private readonly localeService = inject(LocaleService);
  protected readonly triggerSize = computed<BrnButtonConfig['size']>(() =>
    this.size() == 'lg' ? 'lg' : 'default',
  );
  protected readonly currentLocale = this.localeService.currentLocale;
  protected readonly currentLocaleInfo = this.localeService.currentLocaleInfo;
  protected supportedLocales = SUPPORTED_LOCALES;
  protected handleLocaleChange(locale: SupportedLocale) {
    if (this.currentLocale() == locale) return;
    this.localeService.setLocale(locale);
  }
}
