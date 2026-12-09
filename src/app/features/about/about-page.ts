import { signal, computed } from '@angular/core';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '@app/shared/components/navbar/navbar';

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent],
  template: `
    <app-navbar />
    <main class="page-content" role="main">
      <section class="page-hero">
        <div class="container">
          <h1 i18n="@@about.title">About MogTrade</h1>
          <p class="page-description" i18n="@@about.description">
            We're building the future of intelligent trading — one smart decision at a time.
          </p>
        </div>
      </section>
      <section class="about-mission">
        <div class="container">
          <div class="mission-content">
            <div class="mission-text">
              <h2 i18n="@@about.mission.title">Our Mission</h2>
              <p i18n="@@about.mission.p1">
                MogTrade was founded on a simple belief: every trader deserves access to institutional-grade tools 
                and intelligence. The financial markets have long been dominated by hedge funds and proprietary 
                trading firms with massive resources. We're changing that.
              </p>
              <p i18n="@@about.mission.p2">
                By combining cutting-edge AI, real-time analytics, and lightning-fast execution, we're democratizing 
                access to the same caliber of tools that were once reserved for the few. Whether you're a beginner 
                learning the ropes or a seasoned professional managing millions, MogTrade gives you the edge you need.
              </p>
              <a routerLink="/careers" class="btn btn-primary" i18n="@@about.mission.cta">Join Our Mission</a>
            </div>
            <div class="mission-visual">
              <div class="mission-stats">
                <div class="stat" *ngFor="let stat of missionStats()">
                  <div class="stat-value">{{ stat.value }}</div>
                  <div class="stat-label" i18n="@@about.mission.{{stat.key}}">{{ stat.label }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section class="values">
        <div class="container">
          <header class="section-header">
            <h2 i18n="@@about.values.title">Our Values</h2>
            <p i18n="@@about.values.subtitle">The principles that guide everything we build</p>
          </header>
          <div class="values-grid">
            <article class="value-card" *ngFor="let value of values()">
              <div class="value-icon" [style.background]="value.gradient">
                <svg [innerHTML]="value.icon"></svg>
              </div>
              <h3 [attr.data-i18n]="value.titleKey">{{ value.title }}</h3>
              <p [attr.data-i18n]="value.descKey">{{ value.description }}</p>
            </article>
          </div>
        </div>
      </section>
      <section class="team">
        <div class="container">
          <header class="section-header">
            <h2 i18n="@@about.team.title">Meet the Team</h2>
            <p i18n="@@about.team.subtitle">A diverse group of traders, engineers, and designers</p>
          </header>
          <div class="team-grid">
            <article class="team-card" *ngFor="let member of team()">
              <div class="team-avatar" [style.background]="member.gradient">
                <span>{{ member.initials }}</span>
              </div>
              <h4>{{ member.name }}</h4>
              <p class="team-role">{{ member.role }}</p>
              <p class="team-bio" i18n="@@about.team.{{member.key}}.bio">{{ member.bio }}</p>
            </article>
          </div>
        </div>
      </section>
      <section class="cta-section">
        <div class="container">
          <div class="cta-content">
            <h2 i18n="@@about.cta.title">Want to build the future of trading?</h2>
            <p i18n="@@about.cta.description">We're always looking for exceptional talent to join our mission.</p>
            <a routerLink="/careers" class="btn btn-primary btn-lg" i18n="@@about.cta.button">View Open Roles</a>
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
      max-width: 600px;
      margin: 0 auto;
    }

    .about-mission {
      padding: 6rem 0;
    }

    .mission-content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      align-items: center;
    }

    .mission-text h2 {
      font-size: clamp(2rem, 3vw, 2.5rem);
      font-weight: 700;
      color: var(--text-primary, #111827);
      margin: 0 0 1.5rem;
    }

    .mission-text p {
      font-size: 1.125rem;
      line-height: 1.7;
      color: var(--text-secondary, #6b7280);
      margin: 0 0 1.5rem;
    }

    .mission-stats {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1.5rem;
    }

    .stat {
      padding: 2rem;
      background: var(--surface-color, #fff);
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 1rem;
      text-align: center;
    }

    .stat-value {
      font-size: 3rem;
      font-weight: 800;
      color: var(--text-primary, #111827);
      line-height: 1;
      margin-bottom: 0.5rem;
      background: linear-gradient(135deg, var(--primary-color, #3b82f6), var(--accent-color, #8b5cf6));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .stat-label {
      font-size: 1rem;
      color: var(--text-secondary, #6b7280);
    }

    .values {
      padding: 6rem 0;
      background: var(--surface-color, #fff);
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

    .values-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.5rem;
    }

    .value-card {
      padding: 2rem;
      background: var(--surface-color, #fff);
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 1rem;
      transition: all 0.3s ease;
    }

    .value-card:hover {
      border-color: var(--primary-color, #3b82f6);
      box-shadow: 0 20px 40px -12px rgba(59, 130, 246, 0.15);
      transform: translateY(-4px);
    }

    .value-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 56px;
      height: 56px;
      border-radius: 1rem;
      margin-bottom: 1.25rem;
    }

    .value-icon svg {
      width: 28px;
      height: 28px;
      color: white;
    }

    .value-card h3 {
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--text-primary, #111827);
      margin: 0 0 0.75rem;
    }

    .value-card p {
      font-size: 1rem;
      line-height: 1.6;
      color: var(--text-secondary, #6b7280);
      margin: 0;
    }

    .team {
      padding: 6rem 0;
      background: var(--surface-color, #fff);
    }

    .team-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.5rem;
    }

    .team-card {
      text-align: center;
      padding: 2rem;
      background: var(--surface-color, #fff);
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 1rem;
    }

    .team-avatar {
      width: 96px;
      height: 96px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 1.25rem;
      font-size: 2rem;
      font-weight: 700;
      color: white;
    }

    .team-card h4 {
      font-size: 1.125rem;
      font-weight: 700;
      color: var(--text-primary, #111827);
      margin: 0 0 0.25rem;
    }

    .team-role {
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--primary-color, #3b82f6);
      margin: 0 0 1rem;
    }

    .team-bio {
      font-size: 0.9375rem;
      line-height: 1.6;
      color: var(--text-secondary, #6b7280);
      margin: 0;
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

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      padding: 1rem 2rem;
      font-size: 1.0625rem;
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
      background: white;
      color: var(--primary-color, #3b82f6);
    }

    .btn-primary:hover {
      background: rgba(255, 255, 255, 0.9);
      transform: translateY(-2px);
    }

    @media (max-width: 768px) {
      .mission-content {
        grid-template-columns: 1fr;
        gap: 2rem;
      }

      .mission-stats {
        grid-template-columns: 1fr;
      }
    }

    @media (prefers-color-scheme: dark) {
      .stat,
      .value-card,
      .team-card {
        background: var(--surface-color, #1f2937);
        border-color: var(--border-color, #374151);
      }

      .value-card:hover,
      .team-card:hover {
        border-color: var(--primary-color, #60a5fa);
        box-shadow: 0 20px 40px -12px rgba(96, 165, 250, 0.15);
      }
    }
  `]
})
export class AboutPageComponent {
  readonly missionStats = signal([
    { key: 'traders', label: 'Active Traders', value: '50K+' },
    { key: 'volume', label: 'Monthly Volume', value: '$2.5B+' },
    { key: 'uptime', label: 'Uptime', value: '99.99%' },
    { key: 'countries', label: 'Countries', value: '120+' }
  ]);

  readonly values = signal([
    {
      title: 'Trader First',
      titleKey: 'about.values.traderFirst.title',
      description: 'Every decision we make starts with the trader in mind. Your success is our only metric.',
      descKey: 'about.values.traderFirst.desc',
      icon: `<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>`,
      gradient: 'linear-gradient(135deg, #3b82f6, #1d4ed8)'
    },
    {
      title: 'Radical Transparency',
      titleKey: 'about.values.transparency.title',
      description: 'Open source when possible, honest pricing always. No hidden fees, no dark pools.',
      descKey: 'about.values.transparency.desc',
      icon: `<path d="M12 22S8 14 8 10V5L12 3L16 10V22"></path><path d="M12 14V11"></path><path d="M8 14H16"></path>`,
      gradient: 'linear-gradient(135deg, #10b981, #059669)'
    },
    {
      title: 'Continuous Innovation',
      titleKey: 'about.values.innovation.title',
      description: 'We ship fast, learn faster, and never settle. The markets evolve — so do we.',
      descKey: 'about.values.innovation.desc',
      icon: `<path d="M12 2L2 7L12 12L22 7L12 2Z"></path><path d="M2 17L12 22L22 17"></path>`,
      gradient: 'linear-gradient(135deg, #8b5cf6, #7c3aed)'
    },
    {
      title: 'Security by Design',
      titleKey: 'about.values.security.title',
      description: 'Your assets and data are protected by institutional-grade security at every layer.',
      descKey: 'about.values.security.desc',
      icon: `<path d="M12 22S8 14 8 10V5L12 3L16 10V22"></path><path d="M12 14V11"></path><path d="M8 14H16"></path>`,
      gradient: 'linear-gradient(135deg, #ec4899, #db2777)'
    }
  ]);

  readonly team = signal([
    {
      name: 'Sarah Chen',
      role: 'CEO & Co-founder',
      initials: 'SC',
      key: 'sarah',
      bio: 'Former quant at Citadel. Built algorithmic trading systems for 10+ years. Stanford CS PhD.',
      gradient: 'linear-gradient(135deg, #3b82f6, #8b5cf6)'
    },
    {
      name: 'Marcus Johnson',
      role: 'CTO & Co-founder',
      initials: 'MJ',
      key: 'marcus',
      bio: 'Ex-Google Brain engineer. ML infrastructure specialist. Published 20+ papers on ML systems.',
      gradient: 'linear-gradient(135deg, #10b981, #8b5cf6)'
    },
    {
      name: 'Elena Rodriguez',
      role: 'Head of Product',
      initials: 'ER',
      key: 'elena',
      bio: 'Led product at Robinhood & Coinbase. Passionate about democratizing finance. MIT MBA.',
      gradient: 'linear-gradient(135deg, #f59e0b, #ec4899)'
    },
    {
      name: 'David Park',
      role: 'Head of Engineering',
      initials: 'DP',
      key: 'david',
      bio: 'Built low-latency systems at Jump Trading. Expert in distributed systems & Rust. CMU ECE.',
      gradient: 'linear-gradient(135deg, #6366f1, #ec4899)'
    }
  ]);
}