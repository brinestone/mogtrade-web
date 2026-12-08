import { Component } from '@angular/core';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideTrendingUp, lucideTrendingDown, lucideActivity } from '@ng-icons/lucide';

@Component({
  selector: 'mt-overview',
  imports: [HlmCardImports, NgIcon],
  viewProviders: [
    provideIcons({
      lucideTrendingUp,
      lucideTrendingDown,
      lucideActivity,
    }),
  ],
  templateUrl: './overview.page.html',
  styleUrl: './overview.page.scss',
})
export class OverviewPage {}