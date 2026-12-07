import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideStars, lucideTrendingUpDown } from '@ng-icons/lucide';
import { HlmTabsImports } from '@spartan-ng/helm/tabs';

@Component({
  selector: 'mt-markets',
  imports: [RouterOutlet, HlmTabsImports, NgIcon, RouterLink],
  templateUrl: './markets.layout.html',
  styleUrl: './markets.layout.scss',
  viewProviders: [
    provideIcons({
      lucideTrendingUpDown,
      lucideStars,
    }),
  ],
})
export class MarketsLayout {
  protected readonly tabs = [
    { path: 'overview', label: 'Overview', icon: 'lucideTrendingUpDown' },
    { path: 'watchlists', label: 'Watchlists', icon: 'lucideStars' },
  ];
  protected readonly currentTab = signal('overview');
}
// some random shi
