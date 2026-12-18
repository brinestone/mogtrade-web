import { Component } from '@angular/core';
import { HlmCard, HlmCardHeader, HlmCardTitle, HlmCardContent, HlmCardDescription } from '@spartan-ng/helm/card';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePieChart, lucideTrendingUp, lucideDollarSign, lucideActivity } from '@ng-icons/lucide';

@Component({
  imports: [HlmCard, HlmCardHeader, HlmCardTitle, HlmCardContent, HlmCardDescription, NgIcon],
  viewProviders: [
    provideIcons({
      lucidePieChart,
      lucideTrendingUp,
      lucideDollarSign,
      lucideActivity,
    }),
  ],
  selector: 'mt-portfolio',
  styleUrl: './portfolio.page.scss',
  templateUrl: './portfolio.page.html',
})
export class PortfolioPage {}