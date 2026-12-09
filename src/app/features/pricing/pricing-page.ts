import { signal, computed } from '@angular/core';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '@app/shared/components/navbar/navbar';

@Component({
  selector: 'app-pricing-page',
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent],
  template: `
    <app-navbar />
    <main class="page-content" role="main">
      <section class="page-hero">
        <div class="container">
          <h1 i18n="@@pricing.title">Simple, Transparent Pricing</h1>
          <p class="page-description" i18n="@@pricing.description">
            Choose the plan that fits your trading style. No hidden fees.
          </p>
          <div class="billing-toggle" role="radiogroup" aria-label="Billing period">
            <button
              type="button"
              class="toggle-btn"
              [class.active]="billingPeriod() === 'monthly'"
              (click)="setBilling('monthly')"
              role="radio"
              aria-checked="true"
              i18n="@@pricing.monthly"
            >Monthly</button>
            <button
              type="button"
              class="toggle-btn"
              [class.active]="billingPeriod() === 'yearly'"
              (click)="setBilling('yearly')"
              role="radio"
              aria-checked="false"
              i18n="@@pricing.yearly"
            >Yearly <span class="save-badge">Save 20%</span></button>
          </div>
        </div>
      </section>
      <section class="pricing-cards">
        <div class="container">
          <div class="pricing-grid">
            <article class="pricing-card" *ngFor="let plan of plans()">
              <header class="card-header">
                <h3 [attr.data-i18n]="plan.nameKey">{{ plan.name }}</h3>
                <p class="plan-description" [attr.data-i18n]="plan.descKey">{{ plan.description }}</p>
              </header>
              <div class="plan-price">
                <span class="price-amount">{{ plan.prices[billingPeriod()].amount }}</span>
                <span class="price-period" i18n="@@pricing.perMonth">/month</span>
              </div>
              <ul class="plan-features">
                <li *ngFor="let feature of plan.features" [attr.data-i18n]="feature.key">{{ feature.text }}</li>
              </ul>
              <footer class="card-footer">
                <a [routerLink]="plan.ctaLink" class="btn" [class.btn-primary]="plan.popular" [class.btn-outline]="!plan.popular" [attr.data-i18n]="plan.ctaKey">{{ plan.cta }}</a>
              </footer>
              @if (plan.popular) {
                <div class="popular-badge" i18n="@@pricing.mostPopular">Most Popular</div>
              }
            </article>
          </div>
        </div>
      </section>
      <section class="faq-section">
        <div class="container">
          <h2 class="section-title" i18n="@@pricing.faq.title">Frequently Asked Questions</h2>
          <div class="faq-grid">
            <details class="faq-item" *ngFor="let faq of faqs()">
              <summary class="faq-question" [attr.data-i18n]="faq.qKey">{{ faq.question }}</summary>
              <div class="faq-answer" [attr.data-i18n]="faq.aKey">{{ faq.answer }}</div>
            </details>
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
    }

    .page-description {
      font-size: 1.25rem;
      color: var(--text-secondary, #6b7280);
      margin: 0 0 2rem;
    }

    .billing-toggle {
      display: inline-flex;
      background: var(--surface-hover, #f3f4f6);
      border-radius: 0.75rem;
      padding: 0.25rem;
      gap: 0.25rem;
    }

    .toggle-btn {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.625rem 1.25rem;
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--text-secondary, #6b7280);
      background: transparent;
      border: none;
      border-radius: 0.5rem;
      cursor: pointer;
      transition: all 0.15s ease;
    }

    .toggle-btn.active {
      background: var(--surface-color, #fff);
      color: var(--text-primary, #111827);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    }

    .save-badge {
      font-size: 0.6875rem;
      font-weight: 700;
      color: var(--success-color, #10b981);
      background: color-mix(in srgb, var(--success-color, #10b981) 10%, transparent);
      padding: 0.125rem 0.5rem;
      border-radius: 9999px;
    }

    .pricing-cards {
      padding: 2rem 0 6rem;
    }

    .pricing-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1.5rem;
      max-width: 1000px;
      margin: 0 auto;
      align-items: start;
    }

    .pricing-card {
      position: relative;
      display: flex;
      flex-direction: column;
      background: var(--surface-color, #fff);
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 1rem;
      padding: 2rem;
      transition: all 0.3s ease;
    }

    .pricing-card:hover {
      border-color: var(--primary-color, #3b82f6);
      box-shadow: 0 20px 40px -12px rgba(59, 130, 246, 0.15);
    }

    .pricing-card.popular {
      border-color: var(--primary-color, #3b82f6);
      box-shadow: 0 25px 50px -12px rgba(59, 130, 246, 0.2);
    }

    .card-header {
      text-align: center;
      margin-bottom: 1.5rem;
    }

    .card-header h3 {
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--text-primary, #111827);
      margin: 0 0 0.5rem;
    }

    .plan-description {
      font-size: 0.875rem;
      color: var(--text-secondary, #6b7280);
      margin: 0;
    }

    .plan-price {
      text-align: center;
      margin-bottom: 1.5rem;
    }

    .price-amount {
      font-size: 3.5rem;
      font-weight: 800;
      color: var(--text-primary, #111827);
      line-height: 1;
    }

    .price-period {
      font-size: 1rem;
      color: var(--text-muted, #9ca3af);
    }

    .plan-features {
      list-style: none;
      padding: 0;
      margin: 0 0 2rem;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      flex: 1;
    }

    .plan-features li {
      display: flex;
      align-items: flex-start;
      gap: 0.75rem;
      font-size: 0.9375rem;
      color: var(--text-secondary, #6b7280);
    }

    .plan-features li::before {
      content: '✓';
      flex-shrink: 0;
      width: 20px;
      height: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--success-color, #10b981);
      color: white;
      border-radius: 50%;
      font-size: 0.75rem;
      font-weight: 700;
    }

    .card-footer {
      margin-top: auto;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      padding: 0.875rem 1.5rem;
      font-size: 1rem;
      font-weight: 600;
      border-radius: 0.5rem;
      border: 1px solid transparent;
      cursor: pointer;
      transition: all 0.15s ease;
      text-decoration: none;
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

    .popular-badge {
      position: absolute;
      top: -12px;
      left: 50%;
      transform: translateX(-50%);
      font-size: 0.75rem;
      font-weight: 600;
      color: var(--primary-color, #3b82f6);
      background: var(--primary-light, #dbeafe);
      padding: 0.25rem 1rem;
      border-radius: 9999px;
      white-space: nowrap;
    }

    .faq-section {
      padding: 6rem 0;
      background: var(--surface-color, #fff);
      border-top: 1px solid var(--border-color, #e5e7eb);
    }

    .section-title {
      font-size: clamp(2rem, 3vw, 2.5rem);
      font-weight: 700;
      color: var(--text-primary, #111827);
      text-align: center;
      margin: 0 0 2rem;
    }

    .faq-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1rem;
      max-width: 800px;
      margin: 0 auto;
    }

    .faq-item {
      background: var(--surface-color, #fff);
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 0.75rem;
      overflow: hidden;
    }

    .faq-question {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      padding: 1.25rem 1.5rem;
      font-size: 1rem;
      font-weight: 600;
      color: var(--text-primary, #111827);
      background: transparent;
      border: none;
      cursor: pointer;
      text-align: left;
      list-style: none;
    }

    .faq-question::-webkit-details-marker {
      display: none;
    }

    .faq-question::after {
      content: '+';
      font-size: 1.25rem;
      font-weight: 600;
      color: var(--text-muted, #9ca3af);
      transition: transform 0.2s ease;
    }

    details[open] .faq-question::after {
      transform: rotate(45deg);
    }

    .faq-answer {
      padding: 0 1.5rem 1.5rem;
      font-size: 0.9375rem;
      line-height: 1.7;
      color: var(--text-secondary, #6b7280);
    }

    @media (prefers-color-scheme: dark) {
      .pricing-card {
        background: var(--surface-color, #1f2937);
        border-color: var(--border-color, #374151);
      }

      .billing-toggle {
        background: var(--surface-hover, #374151);
      }

      .toggle-btn.active {
        background: var(--surface-color, #1f2937);
      }

      .faq-item {
        background: var(--surface-color, #1f2937);
        border-color: var(--border-color, #374151);
      }
    }
  `]
})
export class PricingPageComponent {
  readonly billingPeriod = signal<'monthly' | 'yearly'>('monthly');

  setBilling(period: 'monthly' | 'yearly'): void {
    this.billingPeriod.set(period);
  }

  readonly plans = signal([
    {
      name: 'Starter',
      nameKey: 'pricing.starter.name',
      description: 'Perfect for beginners learning the ropes',
      descKey: 'pricing.starter.desc',
      prices: { monthly: { amount: '$0' }, yearly: { amount: '$0' } },
      features: [
        { key: 'pricing.starter.feat1', text: 'Basic charting & watchlists' },
        { key: 'pricing.starter.feat2', text: 'Paper trading simulator' },
        { key: 'pricing.starter.feat3', text: 'Community access' },
        { key: 'pricing.starter.feat4', text: 'Email support' }
      ],
      cta: 'Start Free',
      ctaKey: 'pricing.starter.cta',
      ctaLink: '/signup',
      popular: false
    },
    {
      name: 'Pro',
      nameKey: 'pricing.pro.name',
      description: 'For serious traders who need advanced tools',
      descKey: 'pricing.pro.desc',
      prices: { monthly: { amount: '$49' }, yearly: { amount: '$39' } },
      features: [
        { key: 'pricing.pro.feat1', text: 'Everything in Starter' },
        { key: 'pricing.pro.feat2', text: 'Advanced charting & 100+ indicators' },
        { key: 'pricing.pro.feat3', text: 'AI trading assistant (100 queries/mo)' },
        { key: 'pricing.pro.feat4', text: 'Strategy builder & backtesting' },
        { key: 'pricing.pro.feat5', text: 'Priority email & chat support' }
      ],
      cta: 'Get Started',
      ctaKey: 'pricing.pro.cta',
      ctaLink: '/signup',
      popular: true
    },
    {
      name: 'Institutional',
      nameKey: 'pricing.institutional.name',
      description: 'For teams and professional trading desks',
      descKey: 'pricing.institutional.desc',
      prices: { monthly: { amount: '$199' }, yearly: { amount: '$159' } },
      features: [
        { key: 'pricing.institutional.feat1', text: 'Everything in Pro' },
        { key: 'pricing.institutional.feat2', text: 'Unlimited AI queries' },
        { key: 'pricing.institutional.feat3', text: 'Custom integrations & API access' },
        { key: 'pricing.institutional.feat4', text: 'Dedicated account manager' },
        { key: 'pricing.institutional.feat5', text: 'SLA guarantee & phone support' },
        { key: 'pricing.institutional.feat6', text: 'Team collaboration & permissions' }
      ],
      cta: 'Contact Sales',
      ctaKey: 'pricing.institutional.cta',
      ctaLink: '/contact',
      popular: false
    }
  ]);

  readonly faqs = signal([
    {
      question: 'Can I switch plans later?',
      qKey: 'pricing.faq.q1',
      answer: 'Yes, you can upgrade or downgrade at any time. Changes take effect immediately, and we\'ll prorate the difference.',
      aKey: 'pricing.faq.a1'
    },
    {
      question: 'Is there a free trial?',
      qKey: 'pricing.faq.q2',
      answer: 'Yes! All paid plans come with a 14-day free trial. No credit card required to start.',
      aKey: 'pricing.faq.a2'
    },
    {
      question: 'What payment methods do you accept?',
      qKey: 'pricing.faq.q3',
      answer: 'We accept all major credit cards, bank transfers (ACH), and wire transfers for annual plans.',
      aKey: 'pricing.faq.a3'
    },
    {
      question: 'Do you offer discounts for students or non-profits?',
      qKey: 'pricing.faq.q4',
      answer: 'Yes! We offer 50% off Pro plans for verified students and non-profit organizations. Contact our team to learn more.',
      aKey: 'pricing.faq.a4'
    }
  ]);
}