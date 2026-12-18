import { Component } from '@angular/core';
import {
  HlmCard,
  HlmCardHeader,
  HlmCardTitle,
  HlmCardContent,
  HlmCardDescription,
} from '@spartan-ng/helm/card';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideShoppingBag, lucidePlus, lucideFilter, lucideSearch } from '@ng-icons/lucide';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmInput } from '@spartan-ng/helm/input';
import { RouterLink } from '@angular/router';

@Component({
  imports: [
    HlmCard,
    HlmCardHeader,
    RouterLink,
    HlmCardTitle,
    HlmCardContent,
    HlmCardDescription,
    NgIcon,
    HlmButton,
    HlmInput,
  ],
  viewProviders: [
    provideIcons({
      lucideShoppingBag,
      lucidePlus,
      lucideFilter,
      lucideSearch,
    }),
  ],
  selector: 'mt-orders',
  styleUrl: './orders.page.scss',
  templateUrl: './orders.page.html',
})
export class OrdersPage {}
