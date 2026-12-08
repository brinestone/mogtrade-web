import { Component } from '@angular/core';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideList, lucidePlus, lucideFilter } from '@ng-icons/lucide';

@Component({
  selector: 'mt-orders',
  imports: [HlmCardImports, HlmButtonImports, NgIcon],
  viewProviders: [
    provideIcons({
      lucideList,
      lucidePlus,
      lucideFilter,
    }),
  ],
  templateUrl: './orders.page.html',
  styleUrl: './orders.page.scss',
})
export class OrdersPage {}