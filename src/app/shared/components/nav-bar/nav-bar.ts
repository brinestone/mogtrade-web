import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideCandlestickChart,
  lucideChartArea,
  lucideCoins,
  lucideGamepad,
  lucideSearch,
  lucideSquaresIntersect,
} from '@ng-icons/lucide';
import { HlmButton } from '@spartan-ng/helm/button';
import {
  HlmNavigationMenu,
  HlmNavigationMenuContent,
  HlmNavigationMenuItem,
  HlmNavigationMenuLink,
  HlmNavigationMenuList,
  HlmNavigationMenuPortal,
  HlmNavigationMenuTrigger,
} from '@spartan-ng/helm/navigation-menu';
import { LocaleSwitcher } from '../locale-switcher/locale-switcher';
import { ThemeSwitcher } from '../theme-switcher/theme-switcher';

export type NavRoute = {
  label: string;
  icon?: string;
  path: string;
  description?: string;
};
export type NavItem = Omit<NavRoute, 'description' | 'path' | 'icon'> & {
  children?: NavRoute[];
};

@Component({
  imports: [
    HlmNavigationMenu,
    HlmNavigationMenuList,
    HlmNavigationMenuItem,
    HlmNavigationMenuTrigger,
    HlmNavigationMenuPortal,
    HlmNavigationMenuLink,
    NgIcon,
    RouterLink,
    RouterLinkActive,
    HlmNavigationMenuContent,
    HlmButton,
    ThemeSwitcher,
    LocaleSwitcher,
  ],
  viewProviders: [
    provideIcons({
      lucideCoins,
      lucideSearch,
      lucideCandlestickChart,
      lucideChartArea,
      lucideSquaresIntersect,
      lucideGamepad,
    }),
  ],
  selector: 'mt-nav-bar',
  styleUrl: './nav-bar.scss',
  templateUrl: './nav-bar.html',
})
export class NavBar {
  readonly homeRoute = input<string>('/')
  readonly signedIn = input.required<boolean>();
  readonly links = input.required<NavItem[]>();
}
