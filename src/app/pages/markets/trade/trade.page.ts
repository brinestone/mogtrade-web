import { Component } from '@angular/core';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCandlestickChart } from '@ng-icons/lucide';

@Component({
  selector: 'mt-trade',
  imports: [HlmCardImports, NgIcon],
  viewProviders: [
    provideIcons({
      lucideCandlestickChart,
    }),
  ],
  templateUrl: './trade.page.html',
  styleUrl: './trade.page.scss',
})
export class TradePage {}