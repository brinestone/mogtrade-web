import { Component, inject, signal, computed, effect } from '@angular/core';
import { PortfolioService } from '@mogtrade/sdk/services';
import { GetPortfolioResponseContentOutput } from '@mogtrade/sdk/schemas/models';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmTableImports } from '@spartan-ng/helm/table';
import { HlmSpinnerImports } from '@spartan-ng/helm/spinner';
import { HlmAlertImports } from '@spartan-ng/helm/alert';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucidePieChart,
  lucideTrendingUp,
  lucideDollarSign,
  lucideActivity,
  lucideRotateCcw,
  lucideAlertCircle,
  lucideCoins,
} from '@ng-icons/lucide';
import { lastValueFrom } from 'rxjs';

type PortfolioHolding = GetPortfolioResponseContentOutput['portfolio'][number];

@Component({
  selector: 'mt-portfolio',
  imports: [
    HlmCardImports,
    HlmTableImports,
    HlmSpinnerImports,
    HlmAlertImports,
    NgIcon,
  ],
  viewProviders: [
    provideIcons({
      lucidePieChart,
      lucideTrendingUp,
      lucideDollarSign,
      lucideActivity,
      lucideRotateCcw,
      lucideAlertCircle,
      lucideCoins,
    }),
  ],
  templateUrl: './portfolio.page.html',
  styleUrl: './portfolio.page.scss',
})
export class PortfolioPage {
  private readonly portfolioService = inject(PortfolioService);

  protected readonly holdings = signal<PortfolioHolding[]>([]);
  protected readonly loading = signal(true);
  protected readonly error = signal<string | null>(null);

  protected readonly totalValue = computed(() =>
    this.holdings().reduce((sum, h) => sum + (Number(h.currentValue) || 0), 0),
  );

  protected readonly totalPnl = computed(() =>
    this.holdings().reduce((sum, h) => sum + (Number(h.totalPnl) || 0), 0),
  );

  protected readonly dayChange = computed(() =>
    this.holdings().reduce((sum, h) => sum + (Number(h.realizedPnl) || 0), 0),
  );

  protected readonly dayChangePct = computed(() => {
    const totalCost = this.holdings().reduce((sum, h) => sum + (Number(h.totalCostBasis) || 0), 0);
    return totalCost > 0 ? (this.dayChange() / totalCost) * 100 : 0;
  });

  protected readonly pnlColor = computed(() => (this.totalPnl() >= 0 ? 'text-green-500' : 'text-red-500'));
  protected readonly dayChangeColor = computed(() => (this.dayChange() >= 0 ? 'text-green-500' : 'text-red-500'));

  constructor() {
    effect(() => {
      this.loadPortfolio();
    });
  }

  async loadPortfolio(): Promise<void> {
    this.loading.set(true);
    this.error.set(null);
    try {
      const response = await lastValueFrom(this.portfolioService.getPortfolio());
      this.holdings.set(response.portfolio ?? []);
    } catch (err) {
      const httpError = err as { error?: { error?: string }; message?: string };
      this.error.set(httpError.error?.error ?? httpError.message ?? 'Failed to load portfolio');
    } finally {
      this.loading.set(false);
    }
  }

  protected retry(): void {
    this.loadPortfolio();
  }

  protected formatCurrency(value: string | number | undefined): string {
    const num = Number(value ?? 0);
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(num);
  }

  protected formatQuantity(value: string | number | undefined): string {
    const num = Number(value ?? 0);
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 8,
    }).format(num);
  }

  protected formatPercent(value: string | number | undefined): string {
    const num = Number(value ?? 0);
    const sign = num >= 0 ? '+' : '';
    return `${sign}${num.toFixed(2)}%`;
  }

  protected getPnlClass(value: string | number | undefined): string {
    const num = Number(value ?? 0);
    return num >= 0 ? 'text-green-500' : 'text-red-500';
  }
}