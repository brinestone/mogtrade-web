import { Component, computed, inject, input } from '@angular/core';
import { ThemeMode, ThemeService } from '@app/core/theme/theme.service';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideComputer, lucideMoon, lucideSun, lucideSunMoon } from '@ng-icons/lucide';
import { BrnButtonConfig, HlmButton } from '@spartan-ng/helm/button';
import {
  HlmDropdownMenu,
  HlmDropdownMenuCheckbox,
  HlmDropdownMenuCheckboxIndicator,
  HlmDropdownMenuGroup,
  HlmDropdownMenuTrigger
} from '@spartan-ng/helm/dropdown-menu';

@Component({
  imports: [
    HlmDropdownMenu,
    HlmDropdownMenuGroup,
    HlmDropdownMenuTrigger,
    HlmDropdownMenuCheckbox,
    HlmDropdownMenuCheckboxIndicator,
    NgIcon,
    HlmButton,
  ],
  selector: 'mt-theme-switcher',
  styleUrl: './theme-switcher.scss',
  templateUrl: './theme-switcher.html',
  viewProviders: [
    provideIcons({
      lucideSun,
      lucideMoon,
      lucideSunMoon,
      lucideComputer,
    }),
  ],
})
export class ThemeSwitcher {
  readonly size = input<'sm' | 'lg'>('sm');
  protected readonly triggerSize = computed<BrnButtonConfig['size']>(() =>
    this.size() == 'lg' ? 'lg' : 'default',
  );
  private readonly themeService = inject(ThemeService);
  protected readonly currentTheme = computed(() => this.themeService.mode());
  protected readonly themeIcon = computed(() => {
    const theme = this.themeService.mode();
    return this.options.find(o => o.name == theme)!.icon
  });
  protected readonly options = [
    { label: $localize`Light`, icon: 'lucideSun', name: 'light' as ThemeMode },
    { label: $localize`Dark`, icon: 'lucideMoon', name: 'dark' as ThemeMode },
    { label: $localize`System`, icon: 'lucideSunMoon', name: 'system' as ThemeMode },
  ];
  protected readonly currentThemeOption = computed(() => {
    const theme = this.currentTheme();
    return this.options.find((o) => o.name == theme)!;
  });
  protected handleThemeChange(theme: ThemeMode) {
    if (this.currentTheme() == theme) return;
    this.themeService.setMode(theme);
  }
}
