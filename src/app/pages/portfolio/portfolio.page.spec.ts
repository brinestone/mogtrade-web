import { TestBed, ComponentFixture } from '@angular/core/testing';
import { PortfolioPage } from './portfolio.page';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('PortfolioPage', () => {
  let component: PortfolioPage;
  let fixture: ComponentFixture<PortfolioPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PortfolioPage],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PortfolioPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display portfolio title', () => {
    const title = fixture.nativeElement.querySelector('h1');
    expect(title?.textContent).toContain('Portfolio');
  });

  it('should display portfolio subtitle', () => {
    const subtitle = fixture.nativeElement.querySelector('p.text-muted-foreground');
    expect(subtitle?.textContent).toContain('Your holdings and performance');
  });

  it('should display total value card', () => {
    const totalValueCard = fixture.nativeElement.querySelector('div[hlmCard]:has(ng-icon[name="lucideDollarSign"])');
    expect(totalValueCard).toBeTruthy();
    expect(totalValueCard?.textContent).toContain('Total Value');
    expect(totalValueCard?.textContent).toContain('$0.00');
  });

  it('should display total P&L card', () => {
    const pnlCard = fixture.nativeElement.querySelector('div[hlmCard]:has(ng-icon[name="lucideTrendingUp"])');
    expect(pnlCard).toBeTruthy();
    expect(pnlCard?.textContent).toContain('Total P&L');
    expect(pnlCard?.textContent).toContain('$0.00');
  });

  it('should display day change card', () => {
    const dayChangeCard = fixture.nativeElement.querySelector('div[hlmCard]:has(ng-icon[name="lucidePieChart"])');
    expect(dayChangeCard).toBeTruthy();
    expect(dayChangeCard?.textContent).toContain('Day Change');
    expect(dayChangeCard?.textContent).toContain('$0.00 (0.00%)');
  });

  it('should display holdings section with empty state', () => {
    const holdingsCard = fixture.nativeElement.querySelector('div[hlmCard]:has(div[hlmCardTitle])');
    expect(holdingsCard).toBeTruthy();
    expect(holdingsCard?.textContent).toContain('Holdings');
    expect(holdingsCard?.textContent).toContain('No holdings yet');
  });
});