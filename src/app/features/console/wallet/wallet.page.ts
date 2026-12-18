import { Component } from '@angular/core';
import { HlmCard, HlmCardHeader, HlmCardTitle, HlmCardContent, HlmCardDescription } from '@spartan-ng/helm/card';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideWallet, lucideArrowDownToLine, lucideArrowUpFromLine, lucideArrowLeftRight, lucideDollarSign } from '@ng-icons/lucide';
import { HlmButton } from '@spartan-ng/helm/button';
import { RouterLink } from '@angular/router';

@Component({
  imports: [HlmCard, HlmCardHeader, HlmCardTitle, HlmCardContent, HlmCardDescription, NgIcon, HlmButton, RouterLink],
  viewProviders: [
    provideIcons({
      lucideWallet,
      lucideArrowDownToLine,
      lucideArrowUpFromLine,
      lucideArrowLeftRight,
      lucideDollarSign,
    }),
  ],
  selector: 'mt-wallet',
  styleUrl: './wallet.page.scss',
  templateUrl: './wallet.page.html',
})
export class WalletPage {}