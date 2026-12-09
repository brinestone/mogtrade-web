import { signal, computed } from '@angular/core';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '@app/shared/components/navbar/navbar';

@Component({
  selector: 'app-demo-page',
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent],
  template: `
    <app-navbar />
    <main class="page-content" role="main">
      <section class="demo-hero">
        <div class="container">
          <h1 i18n="@@demo.title">See MogTrade in Action</h1>
          <p class="page-description" i18n="@@demo.description">
            Watch a live walkthrough of the platform's key features and workflows
          </p>
        </div>
      </section>
      <section class="demo-video">
        <div class="container">
          <div class="video-wrapper">
            <div class="video-placeholder" aria-label="Demo video placeholder">
              <div class="video-play-button" (click)="playVideo()" aria-label="Play demo video">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <polygon points="5 3 19 12 5 21"></polygon>
                </svg>
              </div>
              <div class="video-thumbnail" [style.background]="'linear-gradient(135deg, var(--primary-color, #3b82f6), var(--accent-color, #8b5cf6))'"></div>
            </div>
            <p class="video-caption" i18n="@@demo.videoCaption">5-minute platform walkthrough</p>
          </div>
        </div>
      </section>
      <section class="demo-highlights">
        <div class="container">
          <header class="section-header">
            <h2 i18n="@@demo.highlights.title">Key Features in the Demo</h2>
            <p i18n="@@demo.highlights.subtitle">What you'll see in the walkthrough</p>
          </header>
          <div class="highlights-grid">
            <article class="highlight-card" *ngFor="let highlight of highlights()">
              <div class="highlight-number">{{ highlight.number }}</div>
              <div class="highlight-icon" [style.background]="highlight.gradient">
                <svg [innerHTML]="highlight.icon"></svg>
              </div>
              <h3 [attr.data-i18n]="highlight.titleKey">{{ highlight.title }}</h3>
              <p [attr.data-i18n]="highlight.descKey">{{ highlight.description }}</p>
            </article>
          </div>
        </div>
      </section>
      <section class="interactive-demo">
        <div class="container">
          <div class="interactive-content">
            <div class="interactive-info">
              <h2 i18n="@@demo.interactive.title">Try It Yourself</h2>
              <p i18n="@@demo.interactive.description">
                Don't just watch — experience it. Start a free trial and explore the platform 
                with $100,000 in paper trading funds.
              </p>
              <ul class="interactive-benefits">
                <li *ngFor="let benefit of interactiveBenefits()" [attr.data-i18n]="benefit.key">{{ benefit.text }}</li>
              </ul>
              <div class="interactive-actions">
                <a routerLink="/signup" class="btn btn-primary btn-lg" i18n="@@demo.interactive.ctaPrimary">Start Free Trial</a>
                <a routerLink="/docs/quickstart" class="btn btn-outline btn-lg" i18n="@@demo.interactive.ctaSecondary">Read Quick Start Guide</a>
              </div>
            </div>
            <div class="interactive-preview">
              <div class="preview-window">
                <div class="preview-header">
                  <div class="preview-dots"><span></span><span></span><span></span></div>
                  <span class="preview-title" i18n="@@demo.interactive.previewTitle">Paper Trading Dashboard</span>
                </div>
                <div class="preview-content">
                  <div class="preview-metric">
                    <span class="preview-label" i18n="@@demo.interactive.portfolioValue">Portfolio Value</span>
                    <span class="preview-value">$100,000.00</span>
                  </div>
                  <div class="preview-chart-placeholder" aria-hidden="true">
                    <svg viewBox="0 0 300 150" fill="none" stroke="var(--primary-color, #3b82f6)" stroke-width="2">
                      <path d="M10,120 L30,100 L50,110 L70,90 L90,95 L110,80 L130,85 L150,70 L170,75 L190,65 L210,68 L230,60 L250,58 L270,55 L290,52"></path>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section class="cta-section">
        <div class="container">
          <div class="cta-content">
            <h2 i18n="@@demo.cta.title">Ready to start trading smarter?</h2>
            <p i18n="@@demo.cta.description">Join 50,000+ traders on MogTrade today</p>
            <a routerLink="/signup" class="btn btn-primary btn-lg" i18n="@@demo.cta.button">Start Free Trial</a>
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

    .demo-hero {
      padding: 6rem 0 4rem;
      text-align: center;
      background: linear-gradient(180deg, var(--surface-color, #fff) 0%, color-mix(in srgb, var(--primary-color, #3b82f6) 3%, transparent) 100%);
    }

    .demo-hero h1 {
      font-size: clamp(2.5rem, 5vw, 4rem);
      font-weight: 800;
      color: var(--text-primary, #111827);
      margin: 0 0 1rem;
    }

    .page-description {
      font-size: 1.25rem;
      color: var(--text-secondary, #6b7280);
      max-width: 600px;
      margin: 0 auto;
    }

    .demo-video {
      padding: 4rem 0 6rem;
    }

    .video-wrapper {
      max-width: 900px;
      margin: 0 auto;
    }

    .video-placeholder {
      position: relative;
      aspect-ratio: 16/9;
      border-radius: 1rem;
      overflow: hidden;
      background: #111;
      cursor: pointer;
      transition: transform 0.3s ease;
    }

    .video-placeholder:hover {
      transform: scale(1.02);
    }

    .video-thumbnail {
      position: absolute;
      inset: 0;
      opacity: 0.8;
    }

    .video-play-button {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 100px;
      height: 100px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: white;
      border-radius: 50%;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
      color: var(--primary-color, #3b82f6);
      transition: all 0.2s ease;
      border: none;
      cursor: pointer;
    }

    .video-play-button:hover {
      transform: translate(-50%, -50%) scale(1.1);
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4);
    }

    .video-caption {
      text-align: center;
      margin-top: 1rem;
      font-size: 0.875rem;
      color: var(--text-muted, #9ca3af);
    }

    .demo-highlights {
      padding: 6rem 0;
    }

    .section-header {
      text-align: center;
      margin-bottom: 3rem;
    }

    .section-header h2 {
      font-size: clamp(2rem, 3vw, 2.5rem);
      font-weight: 700;
      color: var(--text-primary, #111827);
      margin: 0 0 0.5rem;
    }

    .section-header p {
      font-size: 1.125rem;
      color: var(--text-secondary, #6b7280);
      margin: 0;
    }

    .highlights-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.5rem;
    }

    .highlight-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      padding: 2rem;
      background: var(--surface-color, #fff);
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 1rem;
      position: relative;
    }

    .highlight-number {
      position: absolute;
      top: -16px;
      left: 50%;
      transform: translateX(-50%);
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--surface-color, #fff);
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 50%;
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--primary-color, #3b82f6);
    }

    .highlight-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 64px;
      height: 64px;
      border-radius: 1rem;
      margin: 1rem 0 1.25rem;
    }

    .highlight-icon svg {
      width: 32px;
      height: 32px;
      color: white;
    }

    .highlight-card h3 {
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--text-primary, #111827);
      margin: 0 0 0.75rem;
    }

    .highlight-card p {
      font-size: 1rem;
      line-height: 1.6;
      color: var(--text-secondary, #6b7280);
      margin: 0;
    }

    .interactive-demo {
      padding: 6rem 0;
      background: linear-gradient(180deg, var(--surface-color, #fff) 0%, color-mix(in srgb, var(--primary-color, #3b82f6) 3%, transparent) 100%);
    }

    .interactive-content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      align-items: start;
    }

    .interactive-info h2 {
      font-size: clamp(2rem, 3vw, 2.5rem);
      font-weight: 700;
      color: var(--text-primary, #111827);
      margin: 0 0 1rem;
    }

    .interactive-info p {
      font-size: 1.125rem;
      line-height: 1.7;
      color: var(--text-secondary, #6b7280);
      margin: 0 0 2rem;
    }

    .interactive-benefits {
      list-style: none;
      padding: 0;
      margin: 0 0 2rem;
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .interactive-benefits li {
      display: flex;
      align-items: flex-start;
      gap: 0.75rem;
      font-size: 1rem;
      line-height: 1.6;
      color: var(--text-secondary, #6b7280);
    }

    .interactive-benefits li::before {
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

    .interactive-actions {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      padding: 0.875rem 1.5rem;
      font-size: 1rem;
      font-weight: 600;
      border-radius: 0.75rem;
      border: 1px solid transparent;
      cursor: pointer;
      transition: all 0.2s ease;
      text-decoration: none;
    }

    .btn-lg {
      padding: 1rem 2rem;
      font-size: 1.0625rem;
    }

    .btn-primary {
      background: linear-gradient(135deg, var(--primary-color, #3b82f6), var(--accent-color, #8b5cf6));
      color: white;
    }

    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px -6px var(--primary-color, #3b82f6);
    }

    .btn-outline {
      background: transparent;
      color: var(--text-primary, #111827);
      border-color: var(--border-color, #e5e7eb);
    }

    .btn-outline:hover {
      background: var(--surface-hover, #f3f4f6);
      border-color: var(--primary-color, #3b82f6);
    }

    .interactive-preview {
      position: sticky;
      top: 100px;
    }

    .preview-window {
      background: var(--surface-color, #fff);
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 1rem;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
      overflow: hidden;
    }

    .preview-header {
      display: flex;
      align-items: center;
      padding: 0.75rem 1rem;
      background: var(--surface-hover, #f3f4f6);
      border-bottom: 1px solid var(--border-color, #e5e7eb);
    }

    .preview-dots {
      display: flex;
      gap: 0.375rem;
    }

    .preview-dots span {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: var(--border-color, #d1d5db);
    }

    .preview-dots span:first-child { background: #ef4444; }
    .preview-dots span:nth-child(2) { background: #f59e0b; }
    .preview-dots span:last-child { background: #10b981; }

    .preview-title {
      margin-left: 0.75rem;
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--text-primary, #111827);
    }

    .preview-content {
      padding: 2rem;
    }

    .preview-metric {
      margin-bottom: 2rem;
    }

    .preview-label {
      display: block;
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--text-muted, #9ca3af);
      margin-bottom: 0.25rem;
    }

    .preview-value {
      font-size: 2.5rem;
      font-weight: 800;
      color: var(--text-primary, #111827);
    }

    .preview-chart-placeholder {
      height: 120px;
    }

    .preview-chart-placeholder svg {
      width: 100%;
      height: 100%;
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
      .interactive-content {
        grid-template-columns: 1fr;
      }

      .interactive-preview {
        position: static;
        max-width: 400px;
        margin: 0 auto;
      }
    }

    @media (prefers-color-scheme: dark) {
      .highlight-card,
      .preview-window {
        background: var(--surface-color, #1f2937);
        border-color: var(--border-color, #374151);
      }

      .highlight-number {
        background: var(--surface-color, #1f2937);
        border-color: var(--border-color, #374151);
      }
    }
  `]
})
export class DemoPageComponent {
  readonly highlights = signal([
    {
      number: '01',
      title: 'Dashboard Overview',
      titleKey: 'demo.highlights.dashboard.title',
      description: 'Real-time portfolio view with customizable widgets and live P&L tracking.',
      descKey: 'demo.highlights.dashboard.desc',
      icon: `<path d="M3 9L12 2L21 9V20A2 2 0 0 1 19 22H5A2 2 0 0 1 3 20V9Z"></path><path d="M9 22V12H15V22"></path>`,
      gradient: 'linear-gradient(135deg, #3b82f6, #1d4ed8)'
    },
    {
      number: '02',
      title: 'AI Assistant Chat',
      titleKey: 'demo.highlights.ai.title',
      description: 'Natural language queries for portfolio analysis, risk assessment, and trade ideas.',
      descKey: 'demo.highlights.ai.desc',
      icon: `<path d="M12 8V4H8V8H4V12H8V16H12V20H16V16H20V12H16V8H12Z"></path>`,
      gradient: 'linear-gradient(135deg, #8b5cf6, #7c3aed)'
    },
    {
      number: '03',
      title: 'Advanced Charting',
      titleKey: 'demo.highlights.charts.title',
      description: 'Multi-timeframe charts with 100+ indicators, drawing tools, and pattern recognition.',
      descKey: 'demo.highlights.charts.desc',
      icon: `<path d="M18 20V10M12 20V4M6 20v-6"></path>`,
      gradient: 'linear-gradient(135deg, #10b981, #059669)'
    },
    {
      number: '04',
      title: 'Strategy Builder',
      titleKey: 'demo.highlights.strategy.title',
      description: 'Visual drag-and-drop algorithmic strategy builder with backtesting and paper trading.',
      descKey: 'demo.highlights.strategy.desc',
      icon: `<path d="M12 2L2 7L12 12L22 7L12 2Z"></path><path d="M2 17L12 22L22 17"></path>`,
      gradient: 'linear-gradient(135deg, #f59e0b, #d97706)'
    }
  ]);

  readonly interactiveBenefits = signal([
    { key: 'demo.interactive.benefit1', text: '$100,000 virtual funds for paper trading' },
    { key: 'demo.interactive.benefit2', text: 'Full access to all Pro features during trial' },
    { key: 'demo.interactive.benefit3', text: 'Real-time market data & execution simulation' },
    { key: 'demo.interactive.benefit4', text: 'No credit card required to start' }
  ]);

  playVideo(): void {
    // TODO: Implement video playback (modal with video player)
    console.log('Play demo video');
    alert('Demo video playback would open here. This is a placeholder.');
  }
}