import { signal, computed } from '@angular/core';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '@app/shared/components/navbar/navbar';

@Component({
  selector: 'app-docs-page',
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent],
  template: `
    <app-navbar />
    <main class="page-content" role="main">
      <div class="docs-layout">
        <aside class="docs-sidebar" aria-label="Documentation navigation">
          <nav class="sidebar-nav">
            <ul class="nav-section">
              <li class="nav-section-title" i18n="@@docs.gettingStarted">Getting Started</li>
              <li><a routerLink="/docs/introduction" routerLinkActive="active" i18n="@@docs.introduction">Introduction</a></li>
              <li><a routerLink="/docs/quickstart" routerLinkActive="active" i18n="@@docs.quickstart">Quick Start</a></li>
              <li><a routerLink="/docs/installation" routerLinkActive="active" i18n="@@docs.installation">Installation</a></li>
              <li><a routerLink="/docs/configuration" routerLinkActive="active" i18n="@@docs.configuration">Configuration</a></li>
            </ul>
            <ul class="nav-section">
              <li class="nav-section-title" i18n="@@docs.coreConcepts">Core Concepts</li>
              <li><a routerLink="/docs/architecture" routerLinkActive="active" i18n="@@docs.architecture">Architecture</a></li>
              <li><a routerLink="/docs/authentication" routerLinkActive="active" i18n="@@docs.authentication">Authentication</a></li>
              <li><a routerLink="/docs/trading" routerLinkActive="active" i18n="@@docs.trading">Trading Basics</a></li>
              <li><a routerLink="/docs/risk-management" routerLinkActive="active" i18n="@@docs.riskManagement">Risk Management</a></li>
            </ul>
            <ul class="nav-section">
              <li class="nav-section-title" i18n="@@docs.aiFeatures">AI Features</li>
              <li><a routerLink="/docs/ai-assistant" routerLinkActive="active" i18n="@@docs.aiAssistant">AI Assistant</a></li>
              <li><a routerLink="/docs/ai-strategies" routerLinkActive="active" i18n="@@docs.aiStrategies">AI Strategies</a></li>
              <li><a routerLink="/docs/ai-backtesting" routerLinkActive="active" i18n="@@docs.aiBacktesting">AI Backtesting</a></li>
            </ul>
            <ul class="nav-section">
              <li class="nav-section-title" i18n="@@docs.apiReference">API Reference</li>
              <li><a routerLink="/docs/api/rest" routerLinkActive="active" i18n="@@docs.restApi">REST API</a></li>
              <li><a routerLink="/docs/api/websocket" routerLinkActive="active" i18n="@@docs.wsApi">WebSocket API</a></li>
              <li><a routerLink="/docs/api/auth" routerLinkActive="active" i18n="@@docs.apiAuth">API Authentication</a></li>
              <li><a routerLink="/docs/api/rate-limits" routerLinkActive="active" i18n="@@docs.rateLimits">Rate Limits</a></li>
            </ul>
            <ul class="nav-section">
              <li class="nav-section-title" i18n="@@docs.advanced">Advanced</li>
              <li><a routerLink="/docs/algo-trading" routerLinkActive="active" i18n="@@docs.algoTrading">Algorithmic Trading</a></li>
              <li><a routerLink="/docs/webhooks" routerLinkActive="active" i18n="@@docs.webhooks">Webhooks</a></li>
              <li><a routerLink="/docs/integrations" routerLinkActive="active" i18n="@@docs.integrations">Integrations</a></li>
            </ul>
          </nav>
        </aside>
        <div class="docs-content-wrapper">
          <article class="docs-content" role="main">
            <header class="docs-header">
              <h1 i18n="@@docs.title">Documentation</h1>
              <p class="docs-description" i18n="@@docs.description">
                Learn how to build, trade, and automate with MogTrade. 
                Our docs cover everything from getting started to advanced algorithmic strategies.
              </p>
              <div class="docs-actions">
                <a routerLink="/docs/quickstart" class="btn btn-primary" i18n="@@docs.quickstartBtn">Quick Start</a>
                <a routerLink="/api-docs" class="btn btn-outline" i18n="@@docs.apiReferenceBtn">API Reference</a>
              </div>
            </header>
            <section class="docs-sections">
              <div class="doc-card" *ngFor="let section of sections()">
                <div class="doc-card-icon" [style.background]="section.gradient">
                  <svg [innerHTML]="section.icon"></svg>
                </div>
                <h3 [attr.data-i18n]="section.titleKey">{{ section.title }}</h3>
                <p [attr.data-i18n]="section.descKey">{{ section.description }}</p>
                <a [routerLink]="section.link" class="doc-card-link" i18n="@@docs.readMore">Read more →</a>
              </div>
            </section>
          </article>
        </div>
      </div>
    </main>
  `,
  styles: [`
    .page-content {
      min-height: calc(100vh - 64px);
    }

    .docs-layout {
      display: grid;
      grid-template-columns: 280px 1fr;
      min-height: calc(100vh - 64px);
    }

    .docs-sidebar {
      position: sticky;
      top: 64px;
      height: calc(100vh - 64px);
      background: var(--surface-color, #fff);
      border-right: 1px solid var(--border-color, #e5e7eb);
      padding: 1.5rem;
      overflow-y: auto;
    }

    .sidebar-nav ul {
      list-style: none;
      padding: 0;
      margin: 0 0 2rem;
    }

    .nav-section-title {
      font-size: 0.6875rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--text-muted, #9ca3af);
      padding: 0.5rem 0.75rem;
      margin: 1rem 0 0.25rem;
    }

    .sidebar-nav li {
      margin: 0.125rem 0;
    }

    .sidebar-nav a {
      display: block;
      padding: 0.5rem 0.75rem;
      font-size: 0.875rem;
      color: var(--text-secondary, #6b7280);
      text-decoration: none;
      border-radius: 0.5rem;
      transition: all 0.15s ease;
    }

    .sidebar-nav a:hover {
      background: var(--surface-hover, #f3f4f6);
      color: var(--text-primary, #111827);
    }

    .sidebar-nav a.active {
      background: var(--primary-light, #dbeafe);
      color: var(--primary-color, #3b82f6);
      font-weight: 500;
    }

    .docs-content-wrapper {
      padding: 2rem 3rem;
      max-width: 900px;
    }

    .docs-header {
      margin-bottom: 3rem;
      padding-bottom: 2rem;
      border-bottom: 1px solid var(--border-color, #e5e7eb);
    }

    .docs-header h1 {
      font-size: clamp(2.5rem, 4vw, 3.5rem);
      font-weight: 800;
      color: var(--text-primary, #111827);
      letter-spacing: -0.03em;
      margin: 0 0 1rem;
    }

    .docs-description {
      font-size: 1.25rem;
      line-height: 1.7;
      color: var(--text-secondary, #6b7280);
      margin: 0 0 2rem;
      max-width: 600px;
    }

    .docs-actions {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      padding: 0.75rem 1.5rem;
      font-size: 1rem;
      font-weight: 600;
      border-radius: 0.5rem;
      border: 1px solid transparent;
      cursor: pointer;
      transition: all 0.15s ease;
      text-decoration: none;
    }

    .btn-primary {
      background: var(--primary-color, #3b82f6);
      color: white;
    }

    .btn-primary:hover {
      background: var(--primary-dark, #2563eb);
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

    .docs-sections {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.5rem;
    }

    .doc-card {
      display: flex;
      flex-direction: column;
      padding: 2rem;
      background: var(--surface-color, #fff);
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 1rem;
      transition: all 0.3s ease;
      text-decoration: none;
    }

    .doc-card:hover {
      border-color: var(--primary-color, #3b82f6);
      box-shadow: 0 20px 40px -12px rgba(59, 130, 246, 0.15);
      transform: translateY(-4px);
    }

    .doc-card-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 56px;
      height: 56px;
      border-radius: 1rem;
      margin-bottom: 1.25rem;
    }

    .doc-card-icon svg {
      width: 28px;
      height: 28px;
      color: white;
    }

    .doc-card h3 {
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--text-primary, #111827);
      margin: 0 0 0.75rem;
    }

    .doc-card p {
      font-size: 1rem;
      line-height: 1.6;
      color: var(--text-secondary, #6b7280);
      margin: 0 0 1.5rem;
      flex: 1;
    }

    .doc-card-link {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--primary-color, #3b82f6);
      text-decoration: none;
      transition: gap 0.15s ease;
    }

    .doc-card-link:hover {
      gap: 0.75rem;
    }

    @media (max-width: 1024px) {
      .docs-layout {
        grid-template-columns: 1fr;
      }

      .docs-sidebar {
        position: fixed;
        left: -280px;
        top: 64px;
        height: calc(100vh - 64px);
        z-index: 100;
        transition: left 0.3s ease;
        box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
      }

      .docs-sidebar.open {
        left: 0;
      }

      .docs-content-wrapper {
        padding: 1.5rem;
      }
    }

    @media (prefers-color-scheme: dark) {
      .docs-sidebar {
        background: var(--surface-color, #1f2937);
        border-color: var(--border-color, #374151);
      }

      .sidebar-nav a:hover {
        background: var(--surface-hover, #374151);
      }

      .sidebar-nav a.active {
        background: var(--primary-light, #1e3a5f);
        color: var(--primary-light, #93c5fd);
      }

      .doc-card {
        background: var(--surface-color, #1f2937);
        border-color: var(--border-color, #374151);
      }

      .doc-card:hover {
        border-color: var(--primary-color, #60a5fa);
        box-shadow: 0 20px 40px -12px rgba(96, 165, 250, 0.15);
      }
    }
  `]
})
export class DocsPageComponent {
  readonly sections = signal([
    {
      title: 'Getting Started',
      titleKey: 'docs.sections.gettingStarted.title',
      description: 'New to MogTrade? Start here to set up your account and make your first trade.',
      descKey: 'docs.sections.gettingStarted.desc',
      icon: `<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path>`,
      gradient: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
      link: '/docs/quickstart'
    },
    {
      title: 'AI Trading Assistant',
      titleKey: 'docs.sections.ai.title',
      description: 'Learn how to use our AI for portfolio analysis, trade ideas, and risk management.',
      descKey: 'docs.sections.ai.desc',
      icon: `<path d="M12 8V4H8V8H4V12H8V16H12V20H16V16H20V12H16V8H12Z"></path>`,
      gradient: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
      link: '/docs/ai-assistant'
    },
    {
      title: 'API Reference',
      titleKey: 'docs.sections.api.title',
      description: 'Complete REST and WebSocket API documentation with examples.',
      descKey: 'docs.sections.api.desc',
      icon: `<path d="M12 2L2 7L12 12L22 7L12 2Z"></path><path d="M2 17L12 22L22 17"></path>`,
      gradient: 'linear-gradient(135deg, #10b981, #059669)',
      link: '/docs/api/rest'
    },
    {
      title: 'Algorithmic Trading',
      titleKey: 'docs.sections.algo.title',
      description: 'Build, test, and deploy automated trading strategies.',
      descKey: 'docs.sections.algo.desc',
      icon: `<path d="M12 2L2 7L12 12L22 7L12 2Z"></path><path d="M2 17L12 22L22 17"></path>`,
      gradient: 'linear-gradient(135deg, #f59e0b, #d97706)',
      link: '/docs/algo-trading'
    }
  ]);
}