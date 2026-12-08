import { Component } from '@angular/core';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideStar, lucidePlus } from '@ng-icons/lucide';

@Component({
  selector: 'mt-watchlists',
  imports: [HlmCardImports, HlmButtonImports, NgIcon],
  viewProviders: [
    provideIcons({
      lucideStar,
      lucidePlus,
    }),
  ],
  templateUrl: './watchlists.page.html',
  styleUrl: './watchlists.page.scss',
})
export class WatchlistsPage {}