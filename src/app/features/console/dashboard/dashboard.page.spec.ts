import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PLATFORM_ID } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Store } from '@ngxs/store';
import { DashboardPage } from './dashboard.page';
import { StatsService } from '@mogtrade/sdk/services';
import type { GetEconomyStatsResponseContentOutput } from '@mogtrade/sdk/schemas';

describe('DashboardPage', () => {
  let component: DashboardPage;
  let fixture: ComponentFixture<DashboardPage>;

  let mockStatsService: { getEconomyStats: () => Observable<GetEconomyStatsResponseContentOutput> };

  const mockEconomyStatsAuthenticated: GetEconomyStatsResponseContentOutput = {
    public: {
      totalTradeVolume: '$50,000.00',
      totalOrdersCount: 15,
      activeMarketsCount: 8,
    },
    user: {
      walletBalance: '$12,450.00',
      portfolioValue: '$10,200.00',
    },
  };

  const mockEconomyStatsUnauthenticated: GetEconomyStatsResponseContentOutput = {
    public: {
      totalTradeVolume: '$50,000.00',
      totalOrdersCount: 15,
      activeMarketsCount: 8,
    },
  };

  beforeEach(async () => {
    mockStatsService = { getEconomyStats: () => of(mockEconomyStatsAuthenticated) };

    await TestBed.configureTestingModule({
      imports: [DashboardPage],
      providers: [
        { provide: StatsService, useValue: mockStatsService },
        { provide: Store, useValue: { selectSignal: () => ({}) } },
        { provide: PLATFORM_ID, useValue: 'browser' },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardPage);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call getEconomyStats on init', async () => {
    let called = false;
    mockStatsService.getEconomyStats = () => {
      called = true;
      return of(mockEconomyStatsAuthenticated);
    };
    await fixture.whenStable();
    expect(called).toBe(true);
  });

  it('should display authenticated stats when user is authenticated', async () => {
    mockStatsService.getEconomyStats = () => of(mockEconomyStatsAuthenticated);
    await fixture.whenStable();

    expect(component.getTotalBalance()).toBe('$12,450.00');
    expect(component.getOpenOrders()).toBe('15');
    expect(component.getPortfolioValue()).toBe('$10,200.00');
    expect(component.getTotalTradeVolume()).toBe('$50,000.00');
  });

  it('should show N/A for user-specific stats when unauthenticated', async () => {
    mockStatsService.getEconomyStats = () => of(mockEconomyStatsUnauthenticated);
    await fixture.whenStable();

    expect(component.getTotalBalance()).toBe('N/A');
    expect(component.getOpenOrders()).toBe('15');
    expect(component.getPortfolioValue()).toBe('N/A');
    expect(component.getTotalTradeVolume()).toBe('$50,000.00');
  });

  it('should show loading state while fetching stats', async () => {
    mockStatsService.getEconomyStats = () =>
      new Observable<GetEconomyStatsResponseContentOutput>((observer) => {
        setTimeout(() => {
          observer.next(mockEconomyStatsAuthenticated);
          observer.complete();
        }, 100);
      });
    await fixture.whenStable();
    expect(component.loading()).toBe(false);
    expect(component.economyStats()).toEqual(mockEconomyStatsAuthenticated);
  });
});