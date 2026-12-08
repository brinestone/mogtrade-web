import { Component } from '@angular/core';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCreditCard, lucidePlus, lucideTrash2 } from '@ng-icons/lucide';

@Component({
  selector: 'tm-payment-page',
  imports: [HlmCardImports, HlmButtonImports, NgIcon],
  viewProviders: [
    provideIcons({
      lucideCreditCard,
      lucidePlus,
      lucideTrash2,
    }),
  ],
  templateUrl: './payment.page.html',
  styleUrl: './payment.page.scss',
})
export class PaymentPage {}