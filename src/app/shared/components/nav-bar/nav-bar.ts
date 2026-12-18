import { booleanAttribute, Component, input } from '@angular/core';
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
import { BooleanInput } from '@angular/cdk/coercion';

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
  readonly hideConsoleButton = input<boolean, BooleanInput>(true, { transform: booleanAttribute });
  readonly homeRoute = input<string>('/');
  readonly signedIn = input.required<boolean>();
  protected readonly links: NavItem[] = [
    {
      label: $localize`Markets`,
      children: [
        {
          label: $localize`Overview`,
          path: '/markets/overview',
          icon: 'lucideSquaresIntersect',
          description: $localize`See what's happening in the market right now`,
        },
        {
          label: $localize`Popular`,
          path: '/markets/popular',
          icon: 'lucideChartArea',
          description: $localize`Know what the most popular and hot assets are in the current market`,
        },
      ],
    },
    {
      label: $localize`Trade`,
      // icon: 'lucideCandlestickChart',
      children: [
        {
          label: $localize`Spot`,
          path: '/trade?type=spot',
          icon: 'lucideCoins',
          description: $localize`Trade spot with advanced tools`,
        },
        {
          label: $localize`Demo`,
          path: '/trade?type=spot&demo=virtual',
          description: $localize`Trade using a virtual account to know learn`,
          icon: 'lucideGamepad',
        },
      ],
    },
  ];
}
