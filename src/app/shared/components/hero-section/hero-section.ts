import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TabbedAssetCardsComponent } from '../tabbed-asset-cards/tabbed-asset-cards';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [CommonModule, RouterLink, TabbedAssetCardsComponent],
  template: `
    <section class="hero-section" aria-labelledby="hero-title">
      <div class="hero-container">
        <div class="hero-content">
          <div class="hero-badge" i18n="@@hero.badge">New: Real-time Market Data</div>
          <h1 id="hero-title" class="hero-title" i18n="@@hero.title">Trade the World's Markets</h1>
          <p class="hero-subtitle" i18n="@@hero.subtitle">Access stocks, crypto, commodities, and forex with institutional-grade tools and AI-powered insights.</p>
          <div class="hero-actions">
            <a routerLink="/signup" class="btn btn-primary btn-lg" i18n="@@hero.ctaPrimary">Start Trading</a>
            <a routerLink="/markets" class="btn btn-outline btn-lg" i18n="@@hero.ctaSecondary">Explore Markets</a>
          </div>
          <div class="hero-trust" i18n="@@hero.trust">Trusted by 50,000+ traders worldwide</div>
        </div>
        <div class="hero-visual">
          <app-tabbed-asset-cards />
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero-section {
      padding: 4rem 0 6rem;
      background: linear-gradient(180deg, var(--surface-color, #fff) 0%, color-mix(in srgb, var(--primary-color, #3b82f6) 3%, transparent) 100%);
    }

    .hero-container {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3rem;
      align-items: start;
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 1.5rem;
    }

    .hero-badge {
      display: inline-flex;
      align-items: center;
      padding: 0.375rem 1rem;
      font-size: 0.8125rem;
      font-weight: 600;
      color: var(--primary-color, #3b82f6);
      background: var(--primary-light, #dbeafe);
      border-radius: 9999px;
      margin-bottom: 1.5rem;
      animation: fadeInUp 0.6s ease-out;
    }

    .hero-title {
      font-size: clamp(2.25rem, 4.5vw, 3.5rem);
      font-weight: 800;
      line-height: 1.15;
      color: var(--text-primary, #111827);
      letter-spacing: -0.02em;
      margin: 0 0 1rem;
      animation: fadeInUp 0.6s ease-out 0.1s both;
    }

    .hero-subtitle {
      font-size: 1.125rem;
      line-height: 1.7;
      color: var(--text-secondary, #6b7280);
      margin: 0 0 2rem;
      max-width: 500px;
      animation: fadeInUp 0.6s ease-out 0.2s both;
    }

    .hero-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
      margin-bottom: 1.5rem;
      animation: fadeInUp 0.6s ease-out 0.3s both;
    }

    .hero-trust {
      font-size: 0.875rem;
      color: var(--text-muted, #9ca3af);
      animation: fadeInUp 0.6s ease-out 0.4s both;
    }

    .hero-visual {
      animation: fadeInUp 0.6s ease-out 0.2s both;
    }

    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      font-weight: 600;
      border-radius: 0.75rem;
      border: 1px solid transparent;
      cursor: pointer;
      transition: all 0.2s ease;
      text-decoration: none;
      white-space: nowrap;
    }

    .btn:focus-visible {
      outline: 2px solid var(--primary-color, #3b82f6);
      outline-offset: 2px;
    }

    .btn-lg {
      padding: 1rem 2rem;
      font-size: 1.0625rem;
    }

    .btn-primary {
      background: linear-gradient(135deg, var(--primary-color, #3b82f6), var(--accent-color, #8b5cf6));
      color: white;
      border-color: transparent;
      box-shadow: 0 4px 14px -4px var(--primary-color, #3b82f6);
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
      color: var(--primary-color, #3b82f6);
    }

    @media (max-width: 1024px) {
      .hero-container {
        grid-template-columns: 1fr;
        gap: 2rem;
      }

      .hero-content {
        order: 2;
        text-align: center;
      }

      .hero-visual {
        order: 1;
      }

      .hero-actions {
        justify-content: center;
      }

      .hero-badge {
        margin-left: auto;
        margin-right: auto;
      }
    }

    @media (max-width: 768px) {
      .hero-section {
        padding: 3rem 0 4rem;
      }

      .hero-title {
        font-size: 2.25rem;
      }

      .hero-subtitle {
        font-size: 1rem;
      }
    }

    @media (prefers-color-scheme: dark) {
      .hero-section {
        background: linear-gradient(180deg, var(--surface-color, #1f2937) 0%, color-mix(in srgb, var(--primary-color, #60a5fa) 5%, transparent) 100%);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .hero-badge,
      .hero-title,
      .hero-subtitle,
      .hero-actions,
      .hero-trust,
      .hero-visual {
        animation: none;
        opacity: 1;
        transform: none;
      }
    }
  `]
})
export class HeroSectionComponent {}