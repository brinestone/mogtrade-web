import { DecimalPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LocaleSwitcher, ThemeSwitcher } from '@app/shared/components';
import { StatsService } from '@mogtrade/sdk/services';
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
import { HlmNavigationMenuImports } from '@spartan-ng/helm/navigation-menu';
import { HlmSkeleton } from '@spartan-ng/helm/skeleton';

type NavRoute = {
  label: string;
  icon?: string;
  path: string;
  description?: string;
};
type NavItem = Omit<NavRoute, 'description' | 'path' | 'icon'> & {
  children?: NavRoute[];
};

@Component({
  imports: [
    HlmNavigationMenuImports,
    HlmButton,
    RouterLink,
    RouterLinkActive,
    NgIcon,
    ThemeSwitcher,
    LocaleSwitcher,
    HlmSkeleton,
    DecimalPipe,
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
  selector: 'mt-landing',
  styleUrl: './landing.page.scss',
  templateUrl: './landing.page.html',
})
export class LandingPage {
  private readonly statsService = inject(StatsService);
  protected readonly userStats = rxResource({
    stream: () => this.statsService.getUserStats(),
  });
  protected readonly verifiedUsers = computed(
    () => this.userStats.value()?.totalVerifiedUsers ?? 0,
  );
  protected readonly links: NavItem[] = [
    {
      label: $localize`Markets`,
      // icon: 'lucideCoins',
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
