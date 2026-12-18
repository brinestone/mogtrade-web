import { Component, inject, signal } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { TitleCasePipe } from '@angular/common';
import {
  lucideTrendingUp,
  lucideTrendingDown,
  lucideDollarSign,
  lucideWallet,
  lucideShoppingBag,
  lucidePieChart,
  lucideActivity,
  lucideClock,
} from '@ng-icons/lucide';
import { HlmCard, HlmCardHeader, HlmCardTitle, HlmCardContent, HlmCardDescription } from '@spartan-ng/helm/card';
import { HlmButton } from '@spartan-ng/helm/button';
import { RouterLink } from '@angular/router';
import { Store } from '@ngxs/store';
import { selectPrincipal } from '@app/features/auth/store/selectors';

type StatCard = {
  label: string;
  value: string;
  change?: string;
  changeType?: 'up' | 'down';
  icon: string;
  description?: string;
};

type QuickAction = {
  label: string;
  description: string;
  icon: string;
  path: string;
};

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

  readonly principal = this.store.selectSignal(selectPrincipal);

  readonly stats = signal<StatCard[]>([
    {
      label: $localize`:@@dashboard.stats.totalBalance:Total Balance`,
      value: '$12,450.00',
      change: '+5.2%',
      changeType: 'up',
      icon: 'lucideDollarSign',
      description: $localize`:@@dashboard.stats.vsLastMonth:vs last month`,
    },
    {
      label: $localize`:@@dashboard.stats.openOrders:Open Orders`,
      value: '3',
      icon: 'lucideShoppingBag',
      description: $localize`:@@dashboard.stats.pendingExecution:pending execution`,
    },
    {
      label: $localize`:@@dashboard.stats.portfolioValue:Portfolio Value`,
      value: '$10,200.00',
      change: '+2.1%',
      changeType: 'up',
      icon: 'lucidePieChart',
      description: $localize`:@@dashboard.stats.vsLastWeek:vs last week`,
    },
    {
      label: $localize`:@@dashboard.stats.volume24h:24h Volume`,
      value: '$1,250.00',
      change: '-1.3%',
      changeType: 'down',
      icon: 'lucideActivity',
      description: $localize`:@@dashboard.stats.vsYesterday:vs yesterday`,
    },
  ]);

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

  readonly recentActivity = signal([
    { type: 'buy', asset: 'BTC/USDT', amount: '0.05', price: '$45,200', time: '2 min ago', status: 'filled' },
    { type: 'sell', asset: 'ETH/USDT', amount: '1.2', price: '$2,850', time: '15 min ago', status: 'filled' },
    { type: 'deposit', asset: 'USDT', amount: '5,000', price: '', time: '1 hour ago', status: 'completed' },
    { type: 'buy', asset: 'SOL/USDT', amount: '50', price: '$98.50', time: '3 hours ago', status: 'pending' },
  ]);
}