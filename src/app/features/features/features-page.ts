import { signal, computed } from '@angular/core';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '@app/shared/components/navbar/navbar';

@Component({
  selector: 'app-features-page',
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent],
  template: `
    <app-navbar />
    <main class="page-content" role="main">
      <section class="page-hero">
        <div class="container">
          <h1 i18n="@@features.title">Features</h1>
          <p class="page-description" i18n="@@features.description">
            Everything you need to trade with confidence and precision
          </p>
        </div>
      </section>
      <section class="features-detailed">
        <div class="container">
          <div class="feature-detail" *ngFor="let feature of features(); let i = index" [class.reverse]="i % 2 === 1">
            <div class="feature-content">
              <h2 [attr.data-i18n]="feature.titleKey">{{ feature.title }}</h2>
              <p [attr.data-i18n]="feature.descKey">{{ feature.description }}</p>
              <ul class="feature-bullets">
                <li *ngFor="let bullet of feature.bullets" [attr.data-i18n]="bullet.key">{{ bullet.text }}</li>
              </ul>
            </div>
            <div class="feature-visual">
              <div class="visual-placeholder" [style.background]="feature.gradient"></div>
            </div>
          </div>
        </div>
      </section>
      <section class="cta-section">
        <div class="container">
          <div class="cta-content">
            <h2 i18n="@@features.cta.title">Ready to experience the future of trading?</h2>
            <p i18n="@@features.cta.description">Join thousands of traders who trust MogTrade</p>
            <a routerLink="/signup" class="btn btn-primary btn-lg" i18n="@@features.cta.button">Start Free Trial</a>
          </div>
        </div>
      </section>
    </main>
  `,
  styles: [`
    .page-content {
      min-height: calc(100vh - 64px);
    }

    .container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 1.5rem;
    }

    .page-hero {
      padding: 6rem 0 4rem;
      text-align: center;
      background: linear-gradient(180deg, var(--surface-color, #fff) 0%, color-mix(in srgb, var(--primary-color, #3b82f6) 3%, transparent) 100%);
    }

    .page-hero h1 {
      font-size: clamp(2.5rem, 5vw, 4rem);
      font-weight: 800;
      color: var(--text-primary, #111827);
      margin: 0 0 1rem;
      letter-spacing: -0.03em;
    }

    .page-description {
      font-size: 1.25rem;
      color: var(--text-secondary, #6b7280);
      max-width: 600px;
      margin: 0 auto;
    }

    .features-detailed {
      padding: 4rem 0;
    }

    .feature-detail {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      align-items: center;
      padding: 4rem 0;
      border-bottom: 1px solid var(--border-color, #e5e7eb);
    }

    .feature-detail:last-child {
      border-bottom: none;
    }

    .feature-detail.reverse {
      direction: rtl;
    }

    .feature-detail.reverse > * {
      direction: ltr;
    }

    .feature-content h2 {
      font-size: clamp(2rem, 3vw, 2.5rem);
      font-weight: 700;
      color: var(--text-primary, #111827);
      margin: 0 0 1rem;
      letter-spacing: -0.02em;
    }

    .feature-content p {
      font-size: 1.125rem;
      line-height: 1.7;
      color: var(--text-secondary, #6b7280);
      margin: 0 0 1.5rem;
      max-width: 500px;
    }

    .feature-bullets {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .feature-bullets li {
      display: flex;
      align-items: flex-start;
      gap: 0.75rem;
      font-size: 1rem;
      line-height: 1.6;
      color: var(--text-secondary, #6b7280);
    }

    .feature-bullets li::before {
      content: '✓';
      flex-shrink: 0;
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--success-color, #10b981);
      color: white;
      border-radius: 50%;
      font-size: 0.75rem;
      font-weight: 700;
    }

    .feature-visual {
      display: flex;
      justify-content: center;
    }

    .visual-placeholder {
      width: 100%;
      max-width: 500px;
      aspect-ratio: 4/3;
      border-radius: 1rem;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
    }

    .cta-section {
      padding: 6rem 0;
      background: linear-gradient(135deg, var(--primary-color, #3b82f6), var(--accent-color, #8b5cf6));
      text-align: center;
    }

    .cta-content {
      max-width: 600px;
      margin: 0 auto;
    }

    .cta-content h2 {
      font-size: clamp(2rem, 4vw, 3rem);
      font-weight: 800;
      color: white;
      margin: 0 0 1rem;
    }

    .cta-content p {
      font-size: 1.25rem;
      color: rgba(255, 255, 255, 0.9);
      margin: 0 0 2rem;
    }

    @media (max-width: 768px) {
      .feature-detail {
        grid-template-columns: 1fr;
        gap: 2rem;
        padding: 2rem 0;
      }

      .feature-detail.reverse {
        direction: ltr;
      }

      .feature-visual {
        order: -1;
      }

      .visual-placeholder {
        max-width: 100%;
      }
    }

    @media (prefers-color-scheme: dark) {
      .feature-detail {
        border-color: var(--border-color, #374151);
      }
    }
  `]
})
export class FeaturesPageComponent {
  readonly features = signal([
    {
      title: 'Advanced Analytics & Charts',
      titleKey: 'features.analytics.title',
      description: 'Real-time market data with customizable charts, 100+ technical indicators, and drawing tools.',
      descKey: 'features.analytics.desc',
      bullets: [
        { key: 'features.analytics.bullet1', text: 'Multi-timeframe charts with 50+ drawing tools' },
        { key: 'features.analytics.bullet2', text: 'Real-time Level 2 market depth & order flow' },
        { key: 'features.analytics.bullet3', text: 'Custom watchlists with alerts & notifications' }
      ],
      gradient: 'linear-gradient(135deg, #3b82f6, #1d4ed8)'
    },
    {
      title: 'AI Trading Assistant',
      titleKey: 'features.ai.title',
      description: 'Get personalized insights, risk analysis, and trade recommendations from our AI models.',
      descKey: 'features.ai.desc',
      bullets: [
        { key: 'features.ai.bullet1', text: 'Natural language portfolio queries' },
        { key: 'features.ai.bullet2', text: 'Automated risk analysis & rebalancing suggestions' },
        { key: 'features.ai.bullet3', text: 'Smart alerts for market-moving events' }
      ],
      gradient: 'linear-gradient(135deg, #8b5cf6, #7c3aed)'
    },
    {
      title: 'Lightning-Fast Execution',
      titleKey: 'features.execution.title',
      description: 'Sub-millisecond order routing with smart order routing across 20+ venues.',
      descKey: 'features.execution.desc',
      bullets: [
        { key: 'features.execution.bullet1', text: 'Smart order routing for best price discovery' },
        { key: 'features.execution.bullet2', text: 'Advanced order types: iceberg, TWAP, VWAP' },
        { key: 'features.execution.bullet3', text: 'Direct market access (DMA) available' }
      ],
      gradient: 'linear-gradient(135deg, #10b981, #059669)'
    },
    {
      title: 'Strategy Automation',
      titleKey: 'features.automation.title',
      description: 'Build, backtest, and deploy algorithmic strategies with our visual strategy builder.',
      descKey: 'features.automation.desc',
      bullets: [
        { key: 'features.automation.bullet1', text: 'Visual drag-and-drop strategy builder' },
        { key: 'features.automation.bullet2', text: 'Walk-forward optimization & Monte Carlo testing' },
        { key: 'features.automation.bullet3', text: 'Paper trading & live deployment in one click' }
      ],
      gradient: 'linear-gradient(135deg, #ec4899, #db2777)'
    }
  ]);
}