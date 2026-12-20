import { TitleCasePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { selectPrincipal } from '@app/features/auth/store/selectors';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideActivity,
  lucideClock,
  lucideDollarSign,
  lucidePieChart,
  lucideShoppingBag,
  lucideTrendingDown,
  lucideTrendingUp,
  lucideWallet,
} from '@ng-icons/lucide';
import { Store } from '@ngxs/store';
import { HlmButton } from '@spartan-ng/helm/button';
import {
  HlmCard,
  HlmCardContent,
  HlmCardDescription,
  HlmCardHeader,
  HlmCardTitle,
} from '@spartan-ng/helm/card';
import {
  HlmTable,
  HlmTableContainer,
  HlmTBody,
  HlmTd,
  HlmTh,
  HlmTHead,
  HlmTr,
} from '@spartan-ng/helm/table';
import { StatsService } from '@mogtrade/sdk/services';
import type { GetEconomyStatsResponseContentOutput } from '@mogtrade/sdk/schemas';

type QuickAction = {
  label: string;
  description: string;
  icon: string;
  path: string;
};

type Activity = {
  type: 'buy' | 'sell' | 'deposit';
  asset: string;
  amount: string;
  price: string;
  time: string;
  status: 'filled' | 'pending' | 'completed';
};

type EconomyStats = GetEconomyStatsResponseContentOutput;

@Component({
  imports: [
    HlmCard,
    HlmCardHeader,
    HlmCardTitle,
    HlmCardContent,
    HlmCardDescription,
    HlmButton,
    RouterLink,
    NgIcon,
    TitleCasePipe,
    HlmTableContainer,
    HlmTable,
    HlmTHead,
    HlmTBody,
    HlmTr,
    HlmTh,
    HlmTd,
  ],
  viewProviders: [
    provideIcons({
      lucideTrendingUp,
      lucideTrendingDown,
      lucideDollarSign,
      lucideWallet,
      lucideShoppingBag,
      lucidePieChart,
      lucideActivity,
      lucideClock,
    }),
  ],
  selector: 'mt-dashboard',
  styleUrl: './dashboard.page.scss',
  templateUrl: './dashboard.page.html',
})
export class DashboardPage {
  private readonly store = inject(Store);
  private readonly statsService = inject(StatsService);

  readonly principal = this.store.selectSignal(selectPrincipal);

  readonly loading = signal(false);
  readonly economyStats = signal<EconomyStats | null>(null);

  readonly quickActions = signal<QuickAction[]>([
    {
      label: $localize`:@@dashboard.actions.newOrder:New Order`,
      description: $localize`:@@dashboard.actions.createOrder:Create a new trade order`,
      icon: 'lucideShoppingBag',
      path: '/console/orders',
    },
    {
      label: $localize`:@@dashboard.actions.viewPortfolio:View Portfolio`,
      description: $localize`:@@dashboard.actions.checkHoldings:Check your holdings and performance`,
      icon: 'lucidePieChart',
      path: '/console/portfolio',
    },
    {
      label: $localize`:@@dashboard.actions.manageWallet:Manage Wallet`,
      description: $localize`:@@dashboard.actions.depositWithdraw:Deposit, withdraw, and transfer funds`,
      icon: 'lucideWallet',
      path: '/console/wallet',
    },
    {
      label: $localize`:@@dashboard.actions.settings:Settings`,
      description: $localize`:@@dashboard.actions.configurePrefs:Configure your account preferences`,
      icon: 'lucideActivity',
      path: '/console/settings',
    },
  ]);

  readonly recentActivity = signal<Activity[]>([
    {
      type: 'buy',
      asset: 'BTC/USDT',
      amount: '0.05',
      price: '$45,200',
      time: '2 min ago',
      status: 'filled',
    },
    {
      type: 'sell',
      asset: 'ETH/USDT',
      amount: '1.2',
      price: '$2,850',
      time: '15 min ago',
      status: 'filled',
    },
    {
      type: 'deposit',
      asset: 'USDT',
      amount: '5,000',
      price: '',
      time: '1 hour ago',
      status: 'completed',
    },
    {
      type: 'buy',
      asset: 'SOL/USDT',
      amount: '50',
      price: '$98.50',
      time: '3 hours ago',
      status: 'pending',
    },
  ]);

  constructor() {
    this.loadEconomyStats();
  }

  private loadEconomyStats(): void {
    this.loading.set(true);
    this.statsService.getEconomyStats().subscribe({
      next: (stats: GetEconomyStatsResponseContentOutput) => {
        this.economyStats.set(stats);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      },
    });
  }

  getTotalBalance(): string {
    return this.economyStats()?.user?.walletBalance ?? $localize`:@@dashboard.stats.notAvailable:N/A`;
  }

  getOpenOrders(): string {
    return String(this.economyStats()?.public.totalOrdersCount ?? 0);
  }

  getPortfolioValue(): string {
    return this.economyStats()?.user?.portfolioValue ?? $localize`:@@dashboard.stats.notAvailable:N/A`;
  }

  getTotalTradeVolume(): string {
    return this.economyStats()?.public.totalTradeVolume ?? $localize`:@@dashboard.stats.notAvailable:N/A`;
  }

  getTypeBadgeClass(type: Activity['type']): string {
    switch (type) {
      case 'buy':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'sell':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'deposit':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
    }
  }

  getTypeIcon(type: Activity['type']): string {
    switch (type) {
      case 'buy':
        return 'lucideTrendingUp';
      case 'sell':
        return 'lucideTrendingDown';
      case 'deposit':
        return 'lucideWallet';
    }
  }

  getStatusBadgeClass(status: Activity['status']): string {
    switch (status) {
      case 'filled':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'completed':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
    }
  }
}