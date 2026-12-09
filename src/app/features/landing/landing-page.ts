import { Component, signal, computed, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <!-- Skip link for accessibility -->
    <a href="#main-content" class="skip-link" i18n="@@landing.skipToContent">Skip to main content</a>

    <main id="main-content" class="landing-page" role="main">
      <!-- Hero Section -->
      <section class="hero" aria-labelledby="hero-title">
        <div class="hero-container">
          <div class="hero-content">
            <div class="hero-badge" i18n="@@landing.hero.badge">New: AI-Powered Trading Assistant</div>
            <h1 id="hero-title" class="hero-title" i18n="@@landing.hero.title">
              Trade Smarter with
              <span class="hero-highlight">MogTrade</span>
            </h1>
            <p class="hero-description" i18n="@@landing.hero.description">
              The intelligent trading platform that combines advanced analytics, AI insights, and seamless execution. 
              Built for traders who demand precision, speed, and security.
            </p>
            <div class="hero-actions">
              <a routerLink="/signup" class="btn btn-primary btn-lg" i18n="@@landing.hero.ctaPrimary">Start Free Trial</a>
              <a routerLink="/demo" class="btn btn-outline btn-lg" i18n="@@landing.hero.ctaSecondary">Watch Demo</a>
            </div>
            <div class="hero-trust" i18n="@@landing.hero.trust">
              Trusted by 10,000+ traders worldwide
            </div>
          </div>
          <div class="hero-visual">
            <div class="hero-dashboard-preview" aria-hidden="true">
              <div class="dashboard-header">
                <div class="dashboard-dots">
                  <span></span><span></span><span></span>
                </div>
              </div>
              <div class="dashboard-content">
                <div class="chart-placeholder">
                  <svg viewBox="0 0 400 200" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20,150 L50,120 L80,140 L110,100 L140,130 L170,90 L200,110 L230,80 L260,100 L290,70 L320,90 L350,60 L380,50" 
                          stroke="url(#gradient)" stroke-linecap="round" stroke-linejoin="round"></path>
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stop-color="#3b82f6"></stop>
                        <stop offset="100%" stop-color="#8b5cf6"></stop>
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
                <div class="dashboard-metrics">
                  <div class="metric">
                    <span class="metric-value">$127,432</span>
                    <span class="metric-label" i18n="@@landing.hero.portfolioValue">Portfolio Value</span>
                  </div>
                  <div class="metric positive">
                    <span class="metric-value">+12.4%</span>
                    <span class="metric-label" i18n="@@landing.hero.todayChange">Today's Change</span>
                  </div>
                  <div class="metric">
                    <span class="metric-value">247</span>
                    <span class="metric-label" i18n="@@landing.hero.activeTrades">Active Trades</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Features Section -->
      <section class="features" aria-labelledby="features-title">
        <div class="container">
          <header class="section-header">
            <h2 id="features-title" class="section-title" i18n="@@landing.features.title">Everything You Need to Trade Confidently</h2>
            <p class="section-description" i18n="@@landing.features.description">
              Powerful tools designed for modern traders — from beginners to professionals.
            </p>
          </header>
          <div class="features-grid">
            @for (feature of features(); track feature.id) {
              <article class="feature-card">
                <div class="feature-icon" [style.background]="feature.gradient" aria-hidden="true">
                  <svg [innerHTML]="feature.icon"></svg>
                </div>
                <h3 class="feature-title" [attr.data-i18n]="feature.titleKey">{{ feature.title }}</h3>
                <p class="feature-description" [attr.data-i18n]="feature.descKey">{{ feature.description }}</p>
              </article>
            }
          </div>
        </div>
      </section>

      <!-- AI Assistant Section -->
      <section class="ai-section" aria-labelledby="ai-title">
        <div class="container">
          <div class="ai-content">
            <div class="ai-visual" aria-hidden="true">
              <div class="ai-chat-preview">
                <div class="chat-header">
                  <div class="chat-dots"><span></span><span></span><span></span></div>
                  <span class="chat-title" i18n="@@landing.ai.chatTitle">AI Trading Assistant</span>
                </div>
                <div class="chat-messages">
                  <div class="message user">
                    <div class="message-avatar">U</div>
                    <div class="message-content">
                      <p i18n="@@landing.ai.userMessage">What's my portfolio risk exposure?</p>
                    </div>
                  </div>
                  <div class="message assistant">
                    <div class="message-avatar">AI</div>
                    <div class="message-content">
                      <p i18n="@@landing.ai.assistantMessage">Your portfolio has moderate risk (6.2/10). Top concentrations: Tech 35%, Crypto 28%. Would you like me to suggest rebalancing?</p>
                    </div>
                  </div>
                  <div class="message user">
                    <div class="message-avatar">U</div>
                    <div class="message-content">
                      <p i18n="@@landing.ai.userMessage2">Yes, show me the recommendation</p>
                    </div>
                  </div>
                  <div class="message assistant typing">
                    <div class="message-avatar">AI</div>
                    <div class="message-content">
                      <div class="typing-indicator"><span></span><span></span><span></span></div>
                    </div>
                  </div>
                </div>
                <div class="chat-input-area">
                  <input type="text" placeholder="Ask about your portfolio..." disabled aria-hidden="true">
                </div>
              </div>
            </div>
            <div class="ai-info">
              <div class="ai-badge" i18n="@@landing.ai.badge">Powered by GPT-4 &amp; Custom Models</div>
              <h2 id="ai-title" class="ai-title" i18n="@@landing.ai.title">Your Personal AI Trading Assistant</h2>
              <p class="ai-description" i18n="@@landing.ai.description">
                Get real-time insights, risk analysis, and trade recommendations tailored to your portfolio. 
                Our AI understands market context and your personal strategy.
              </p>
              <ul class="ai-features">
                @for (feature of aiFeatures(); track feature) {
                  <li [attr.data-i18n]="feature.key">{{ feature.text }}</li>
                }
              </ul>
              <a routerLink="/ai-features" class="btn btn-primary" i18n="@@landing.ai.cta">Explore AI Features</a>
            </div>
          </div>
        </div>
      </section>

      <!-- Stats Section -->
      <section class="stats" aria-labelledby="stats-title">
        <div class="container">
          <h2 id="stats-title" class="sr-only" i18n="@@landing.stats.title">Platform Statistics</h2>
          <div class="stats-grid">
            @for (stat of stats(); track stat.label) {
              <div class="stat-card">
                <div class="stat-value" [attr.data-count]="stat.count">{{ stat.formatted }}</div>
                <div class="stat-label" i18n="@@landing.stats.{{stat.key}}">{{ stat.label }}</div>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="cta" aria-labelledby="cta-title">
        <div class="container">
          <div class="cta-content">
            <h2 id="cta-title" class="cta-title" i18n="@@landing.cta.title">Ready to Trade Smarter?</h2>
            <p class="cta-description" i18n="@@landing.cta.description">
              Join thousands of traders who've already upgraded their trading with MogTrade. 
              Start your 14-day free trial — no credit card required.
            </p>
            <div class="cta-actions">
              <a routerLink="/signup" class="btn btn-primary btn-lg" i18n="@@landing.cta.primary">Start Free Trial</a>
              <a routerLink="/contact" class="btn btn-outline btn-lg" i18n="@@landing.cta.secondary">Contact Sales</a>
            </div>
            <p class="cta-note" i18n="@@landing.cta.note">No credit card required · Cancel anytime · SOC 2 Type II certified</p>
          </div>
        </div>
      </section>
    </main>

    <!-- Footer -->
    <footer class="landing-footer" role="contentinfo">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a routerLink="/" class="footer-logo" aria-label="MogTrade Home">
              <svg class="logo-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <rect width="32" height="32" rx="8" fill="currentColor"></rect>
                <path d="M8 16L14 22L24 10" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path>
              </svg>
              <span>MogTrade</span>
            </a>
            <p class="footer-tagline" i18n="@@landing.footer.tagline">Intelligent trading for the modern investor.</p>
            <div class="footer-social">
              <a href="https://twitter.com/mogtrade" target="_blank" rel="noopener" aria-label="Twitter" i18n="@@landing.footer.twitter">Twitter</a>
              <a href="https://github.com/mogtrade" target="_blank" rel="noopener" aria-label="GitHub" i18n="@@landing.footer.github">GitHub</a>
              <a href="https://discord.gg/mogtrade" target="_blank" rel="noopener" aria-label="Discord" i18n="@@landing.footer.discord">Discord</a>
              <a href="https://linkedin.com/company/mogtrade" target="_blank" rel="noopener" aria-label="LinkedIn" i18n="@@landing.footer.linkedin">LinkedIn</a>
            </div>
          </div>
          <nav class="footer-nav" aria-label="Footer navigation">
            <div class="footer-nav-col">
              <h4 i18n="@@landing.footer.product">Product</h4>
              <ul>
                <li><a routerLink="/features" i18n="@@landing.footer.features">Features</a></li>
                <li><a routerLink="/pricing" i18n="@@landing.footer.pricing">Pricing</a></li>
                <li><a routerLink="/integrations" i18n="@@landing.footer.integrations">Integrations</a></li>
                <li><a routerLink="/api-docs" i18n="@@landing.footer.apiDocs">API Docs</a></li>
                <li><a routerLink="/changelog" i18n="@@landing.footer.changelog">Changelog</a></li>
              </ul>
            </div>
            <div class="footer-nav-col">
              <h4 i18n="@@landing.footer.company">Company</h4>
              <ul>
                <li><a routerLink="/about" i18n="@@landing.footer.about">About</a></li>
                <li><a routerLink="/blog" i18n="@@landing.footer.blog">Blog</a></li>
                <li><a routerLink="/careers" i18n="@@landing.footer.careers">Careers</a></li>
                <li><a routerLink="/press" i18n="@@landing.footer.press">Press</a></li>
                <li><a routerLink="/contact" i18n="@@landing.footer.contact">Contact</a></li>
              </ul>
            </div>
            <div class="footer-nav-col">
              <h4 i18n="@@landing.footer.resources">Resources</h4>
              <ul>
                <li><a routerLink="/docs" i18n="@@landing.footer.docs">Documentation</a></li>
                <li><a routerLink="/help" i18n="@@landing.footer.help">Help Center</a></li>
                <li><a routerLink="/community" i18n="@@landing.footer.community">Community</a></li>
                <li><a routerLink="/webinars" i18n="@@landing.footer.webinars">Webinars</a></li>
                <li><a routerLink="/security" i18n="@@landing.footer.security">Security</a></li>
              </ul>
            </div>
            <div class="footer-nav-col">
              <h4 i18n="@@landing.footer.legal">Legal</h4>
              <ul>
                <li><a routerLink="/privacy" i18n="@@landing.footer.privacy">Privacy Policy</a></li>
                <li><a routerLink="/terms" i18n="@@landing.footer.terms">Terms of Service</a></li>
                <li><a routerLink="/cookies" i18n="@@landing.footer.cookies">Cookie Policy</a></li>
                <li><a routerLink="/compliance" i18n="@@landing.footer.compliance">Compliance</a></li>
              </ul>
            </div>
          </nav>
        </div>
        <div class="footer-bottom">
          <p class="copyright" i18n="@@landing.footer.copyright">© 2024 MogTrade. All rights reserved.</p>
          <div class="footer-links">
            <a routerLink="/privacy" i18n="@@landing.footer.privacyShort">Privacy</a>
            <span aria-hidden="true">·</span>
            <a routerLink="/terms" i18n="@@landing.footer.termsShort">Terms</a>
            <span aria-hidden="true">·</span>
            <a routerLink="/cookies" i18n="@@landing.footer.cookiesShort">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .landing-page {
      min-height: 100vh;
    }

    .skip-link {
      position: absolute;
      top: -100%;
      left: 50%;
      transform: translateX(-50%);
      padding: 0.75rem 1.5rem;
      background: var(--primary-color, #3b82f6);
      color: white;
      text-decoration: none;
      border-radius: 0.5rem;
      font-weight: 500;
      z-index: 10000;
      transition: top 0.2s ease;
    }

    .skip-link:focus {
      top: 1rem;
    }

    /* Container */
    .container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 1.5rem;
    }

    /* Hero Section */
    .hero {
      padding: 6rem 0 8rem;
      background: linear-gradient(180deg, var(--surface-color, #fff) 0%, color-mix(in srgb, var(--primary-color, #3b82f6) 3%, transparent) 100%);
    }

    .hero-container {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      align-items: center;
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
      font-size: clamp(2.5rem, 5vw, 4rem);
      font-weight: 800;
      line-height: 1.1;
      color: var(--text-primary, #111827);
      letter-spacing: -0.03em;
      margin: 0 0 1.5rem;
      animation: fadeInUp 0.6s ease-out 0.1s both;
    }

    .hero-highlight {
      background: linear-gradient(135deg, var(--primary-color, #3b82f6), var(--accent-color, #8b5cf6));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .hero-description {
      font-size: 1.25rem;
      line-height: 1.7;
      color: var(--text-secondary, #6b7280);
      margin: 0 0 2rem;
      max-width: 540px;
      animation: fadeInUp 0.6s ease-out 0.2s both;
    }

    .hero-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
      margin-bottom: 2rem;
      animation: fadeInUp 0.6s ease-out 0.3s both;
    }

    .hero-trust {
      font-size: 0.875rem;
      color: var(--text-muted, #9ca3af);
      animation: fadeInUp 0.6s ease-out 0.4s both;
    }

    .hero-visual {
      display: flex;
      justify-content: center;
      animation: fadeInUp 0.6s ease-out 0.2s both;
    }

    .hero-dashboard-preview {
      width: 100%;
      max-width: 500px;
      background: var(--surface-color, #fff);
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 1rem;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
      overflow: hidden;
    }

    .dashboard-header {
      display: flex;
      align-items: center;
      padding: 0.75rem 1rem;
      background: var(--surface-hover, #f3f4f6);
      border-bottom: 1px solid var(--border-color, #e5e7eb);
    }

    .dashboard-dots {
      display: flex;
      gap: 0.375rem;
    }

    .dashboard-dots span {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: var(--border-color, #d1d5db);
    }

    .dashboard-dots span:first-child { background: #ef4444; }
    .dashboard-dots span:nth-child(2) { background: #f59e0b; }
    .dashboard-dots span:last-child { background: #10b981; }

    .dashboard-content {
      padding: 1.5rem;
    }

    .chart-placeholder {
      height: 160px;
      margin-bottom: 1.5rem;
    }

    .chart-placeholder svg {
      width: 100%;
      height: 100%;
    }

    .dashboard-metrics {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1rem;
    }

    .metric {
      padding: 1rem;
      background: var(--surface-hover, #f3f4f6);
      border-radius: 0.75rem;
      text-align: center;
    }

    .metric.positive .metric-value {
      color: #10b981;
    }

    .metric-value {
      display: block;
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--text-primary, #111827);
      line-height: 1.2;
    }

    .metric-label {
      display: block;
      font-size: 0.75rem;
      font-weight: 500;
      color: var(--text-muted, #9ca3af);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin-top: 0.25rem;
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

    /* Buttons */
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

    /* Features Section */
    .features {
      padding: 8rem 0;
      background: var(--surface-color, #fff);
    }

    .section-header {
      text-align: center;
      max-width: 720px;
      margin: 0 auto 4rem;
    }

    .section-title {
      font-size: clamp(2rem, 4vw, 3rem);
      font-weight: 800;
      line-height: 1.2;
      color: var(--text-primary, #111827);
      letter-spacing: -0.02em;
      margin: 0 0 1rem;
    }

    .section-description {
      font-size: 1.125rem;
      line-height: 1.7;
      color: var(--text-secondary, #6b7280);
      margin: 0;
    }

    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1.5rem;
      max-width: 1280px;
      margin: 0 auto;
    }

    .feature-card {
      padding: 2rem;
      background: var(--surface-color, #fff);
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 1rem;
      transition: all 0.3s ease;
    }

    .feature-card:hover {
      border-color: var(--primary-color, #3b82f6);
      box-shadow: 0 20px 40px -12px rgba(59, 130, 246, 0.15);
      transform: translateY(-4px);
    }

    .feature-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 56px;
      height: 56px;
      border-radius: 1rem;
      margin-bottom: 1.25rem;
    }

    .feature-icon svg {
      width: 28px;
      height: 28px;
      color: white;
    }

    .feature-title {
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--text-primary, #111827);
      margin: 0 0 0.75rem;
    }

    .feature-description {
      font-size: 1rem;
      line-height: 1.6;
      color: var(--text-secondary, #6b7280);
      margin: 0;
    }

    /* AI Section */
    .ai-section {
      padding: 8rem 0;
      background: linear-gradient(180deg, color-mix(in srgb, var(--primary-color, #3b82f6) 3%, transparent) 0%, var(--surface-color, #fff) 100%);
    }

    .ai-content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      align-items: start;
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 1.5rem;
    }

    .ai-visual {
      position: sticky;
      top: 100px;
    }

    .ai-chat-preview {
      background: var(--surface-color, #fff);
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 1rem;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
      overflow: hidden;
      max-width: 420px;
    }

    .chat-header {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.875rem 1rem;
      background: var(--surface-hover, #f3f4f6);
      border-bottom: 1px solid var(--border-color, #e5e7eb);
    }

    .chat-dots {
      display: flex;
      gap: 0.375rem;
    }

    .chat-dots span {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: var(--border-color, #d1d5db);
    }

    .chat-dots span:first-child { background: #ef4444; }
    .chat-dots span:nth-child(2) { background: #f59e0b; }
    .chat-dots span:last-child { background: #10b981; }

    .chat-title {
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--text-primary, #111827);
    }

    .chat-messages {
      padding: 1rem;
      max-height: 400px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 0.875rem;
    }

    .message {
      display: flex;
      gap: 0.75rem;
      max-width: 85%;
      animation: fadeInUp 0.3s ease-out;
    }

    .message.user {
      align-self: flex-end;
      flex-direction: row-reverse;
    }

    .message-assistant {
      align-self: flex-start;
    }

    .message-avatar {
      flex-shrink: 0;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.75rem;
      font-weight: 700;
      color: white;
    }

    .message.user .message-avatar {
      background: linear-gradient(135deg, var(--primary-color, #3b82f6), var(--accent-color, #8b5cf6));
    }

    .message.assistant .message-avatar {
      background: var(--text-muted, #9ca3af);
    }

    .message-content {
      padding: 0.75rem 1rem;
      background: var(--surface-hover, #f3f4f6);
      border-radius: 1rem;
      border-bottom-left-radius: 0.25rem;
    }

    .message.user .message-content {
      background: linear-gradient(135deg, var(--primary-color, #3b82f6), var(--accent-color, #8b5cf6));
      color: white;
      border-bottom-left-radius: 1rem;
      border-bottom-right-radius: 0.25rem;
    }

    .message-content p {
      margin: 0;
      font-size: 0.875rem;
      line-height: 1.5;
    }

    .message.typing .message-content {
      background: var(--surface-hover, #f3f4f6);
      padding: 1rem;
    }

    .typing-indicator {
      display: flex;
      gap: 0.25rem;
    }

    .typing-indicator span {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--text-muted, #9ca3af);
      animation: typing 1.4s infinite ease-in-out;
    }

    .typing-indicator span:nth-child(2) { animation-delay: 0.2s; }
    .typing-indicator span:nth-child(3) { animation-delay: 0.4s; }

    @keyframes typing {
      0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
      30% { transform: translateY(-6px); opacity: 1; }
    }

    .chat-input-area {
      padding: 0.875rem 1rem;
      border-top: 1px solid var(--border-color, #e5e7eb);
    }

    .chat-input-area input {
      width: 100%;
      padding: 0.75rem 1rem;
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 9999px;
      font-size: 0.875rem;
      color: var(--text-muted, #9ca3af);
      background: var(--surface-color, #fff);
    }

    .ai-info {
      padding: 1rem 0;
    }

    .ai-badge {
      display: inline-flex;
      align-items: center;
      padding: 0.375rem 1rem;
      font-size: 0.8125rem;
      font-weight: 600;
      color: var(--accent-color, #8b5cf6);
      background: color-mix(in srgb, var(--accent-color, #8b5cf6) 10%, transparent);
      border-radius: 9999px;
      margin-bottom: 1.5rem;
    }

    .ai-title {
      font-size: clamp(2rem, 4vw, 3rem);
      font-weight: 800;
      line-height: 1.2;
      color: var(--text-primary, #111827);
      letter-spacing: -0.02em;
      margin: 0 0 1rem;
    }

    .ai-description {
      font-size: 1.125rem;
      line-height: 1.7;
      color: var(--text-secondary, #6b7280);
      margin: 0 0 2rem;
      max-width: 480px;
    }

    .ai-features {
      list-style: none;
      padding: 0;
      margin: 0 0 2rem;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .ai-features li {
      display: flex;
      align-items: flex-start;
      gap: 0.75rem;
      font-size: 1rem;
      line-height: 1.6;
      color: var(--text-secondary, #6b7280);
    }

    .ai-features li::before {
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

    /* Stats Section */
    .stats {
      padding: 6rem 0;
      background: var(--surface-color, #fff);
      border-top: 1px solid var(--border-color, #e5e7eb);
      border-bottom: 1px solid var(--border-color, #e5e7eb);
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 2rem;
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 1.5rem;
      text-align: center;
    }

    .stat-card {
      padding: 1.5rem;
    }

    .stat-value {
      font-size: clamp(2.5rem, 5vw, 4rem);
      font-weight: 800;
      line-height: 1.1;
      color: var(--text-primary, #111827);
      letter-spacing: -0.03em;
      margin-bottom: 0.5rem;
      background: linear-gradient(135deg, var(--primary-color, #3b82f6), var(--accent-color, #8b5cf6));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .stat-label {
      font-size: 1rem;
      font-weight: 500;
      color: var(--text-secondary, #6b7280);
    }

    /* CTA Section */
    .cta {
      padding: 8rem 0;
      background: linear-gradient(135deg, var(--primary-color, #3b82f6), var(--accent-color, #8b5cf6));
    }

    .cta-content {
      max-width: 720px;
      margin: 0 auto;
      padding: 0 1.5rem;
      text-align: center;
    }

    .cta-title {
      font-size: clamp(2rem, 4vw, 3rem);
      font-weight: 800;
      line-height: 1.2;
      color: white;
      letter-spacing: -0.02em;
      margin: 0 0 1rem;
    }

    .cta-description {
      font-size: 1.25rem;
      line-height: 1.7;
      color: rgba(255, 255, 255, 0.9);
      margin: 0 0 2rem;
    }

    .cta-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
      justify-content: center;
      margin-bottom: 1.5rem;
    }

    .cta-actions .btn-outline {
      border-color: rgba(255, 255, 255, 0.3);
      color: white;
    }

    .cta-actions .btn-outline:hover {
      background: rgba(255, 255, 255, 0.1);
      border-color: white;
      color: white;
    }

    .cta-note {
      font-size: 0.875rem;
      color: rgba(255, 255, 255, 0.7);
      margin: 0;
    }

    /* Footer */
    .landing-footer {
      padding: 4rem 0 2rem;
      background: var(--surface-color, #fff);
      border-top: 1px solid var(--border-color, #e5e7eb);
    }

    .footer-grid {
      display: grid;
      grid-template-columns: 2fr repeat(4, 1fr);
      gap: 3rem;
      max-width: 1280px;
      margin: 0 auto 3rem;
      padding: 0 1.5rem;
    }

    .footer-logo {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      text-decoration: none;
      color: var(--text-primary, #111827);
      font-weight: 700;
      font-size: 1.25rem;
      margin-bottom: 1rem;
    }

    .footer-logo .logo-icon {
      width: 32px;
      height: 32px;
      color: var(--primary-color, #3b82f6);
    }

    .footer-tagline {
      font-size: 1rem;
      line-height: 1.6;
      color: var(--text-secondary, #6b7280);
      margin: 0 0 1.5rem;
      max-width: 280px;
    }

    .footer-social {
      display: flex;
      gap: 1rem;
    }

    .footer-social a {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: var(--surface-hover, #f3f4f6);
      color: var(--text-secondary, #6b7280);
      text-decoration: none;
      transition: all 0.2s ease;
    }

    .footer-social a:hover {
      background: var(--primary-color, #3b82f6);
      color: white;
    }

    .footer-nav {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 2rem;
    }

    .footer-nav-col h4 {
      font-size: 0.875rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--text-primary, #111827);
      margin: 0 0 1rem;
    }

    .footer-nav-col ul {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 0.625rem;
    }

    .footer-nav-col a {
      font-size: 0.875rem;
      color: var(--text-secondary, #6b7280);
      text-decoration: none;
      transition: color 0.2s ease;
    }

    .footer-nav-col a:hover {
      color: var(--primary-color, #3b82f6);
    }

    .footer-bottom {
      padding-top: 2rem;
      border-top: 1px solid var(--border-color, #e5e7eb);
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
      max-width: 1280px;
      margin: 0 auto;
      padding: 2rem 1.5rem 0;
    }

    .copyright {
      font-size: 0.875rem;
      color: var(--text-muted, #9ca3af);
      margin: 0;
    }

    .footer-links {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      font-size: 0.875rem;
      color: var(--text-muted, #9ca3af);
    }

    .footer-links a {
      color: var(--text-muted, #9ca3af);
      text-decoration: none;
      transition: color 0.2s ease;
    }

    .footer-links a:hover {
      color: var(--primary-color, #3b82f6);
    }

    /* Responsive */
    @media (max-width: 1024px) {
      .hero-container {
        grid-template-columns: 1fr;
        text-align: center;
      }

      .hero-content {
        order: 2;
      }

      .hero-visual {
        order: 1;
      }

      .hero-actions {
        justify-content: center;
      }

      .ai-content {
        grid-template-columns: 1fr;
      }

      .ai-visual {
        position: static;
        max-width: 420px;
        margin: 0 auto;
      }

      .footer-grid {
        grid-template-columns: 1fr 1fr;
      }

      .footer-brand {
        grid-column: span 2;
      }

      .footer-nav {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 768px) {
      .hero {
        padding: 4rem 0 6rem;
      }

      .features {
        padding: 5rem 0;
      }

      .ai-section {
        padding: 5rem 0;
      }

      .stats {
        padding: 4rem 0;
      }

      .cta {
        padding: 5rem 0;
      }

      .hero-title {
        font-size: 2.5rem;
      }

      .hero-description {
        font-size: 1.125rem;
      }

      .features-grid {
        grid-template-columns: 1fr;
      }

      .stats-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 1.5rem;
      }

      .dashboard-metrics {
        grid-template-columns: 1fr;
      }

      .footer-grid {
        grid-template-columns: 1fr;
        gap: 2rem;
      }

      .footer-brand {
        grid-column: span 1;
      }

      .footer-nav {
        grid-template-columns: 1fr 1fr;
      }

      .footer-bottom {
        flex-direction: column;
        text-align: center;
      }

      .footer-links {
        order: -1;
      }
    }

    @media (max-width: 480px) {
      .stats-grid {
        grid-template-columns: 1fr;
      }

      .footer-nav {
        grid-template-columns: 1fr;
      }
    }

    /* Dark mode adjustments */
    @media (prefers-color-scheme: dark) {
      .hero {
        background: linear-gradient(180deg, var(--surface-color, #1f2937) 0%, color-mix(in srgb, var(--primary-color, #60a5fa) 5%, transparent) 100%);
      }

      .feature-card {
        background: var(--surface-color, #1f2937);
        border-color: var(--border-color, #374151);
      }

      .feature-card:hover {
        border-color: var(--primary-color, #60a5fa);
        box-shadow: 0 20px 40px -12px rgba(96, 165, 250, 0.15);
      }

      .ai-chat-preview {
        background: var(--surface-color, #1f2937);
        border-color: var(--border-color, #374151);
      }

      .chat-header {
        background: var(--surface-hover, #374151);
        border-color: var(--border-color, #374151);
      }

      .message-content {
        background: var(--surface-hover, #374151);
      }

      .message.user .message-content {
        background: linear-gradient(135deg, var(--primary-color, #60a5fa), var(--accent-color, #a78bfa));
      }

      .message.typing .message-content {
        background: var(--surface-hover, #374151);
      }

      .chat-input-area input {
        background: var(--surface-color, #1f2937);
        border-color: var(--border-color, #374151);
        color: var(--text-muted, #9ca3af);
      }

      .stat-card {
        background: transparent;
      }

      .footer {
        background: var(--surface-color, #1f2937);
        border-color: var(--border-color, #374151);
      }

      .footer-social a {
        background: var(--surface-hover, #374151);
      }

      .footer-nav-col a {
        color: var(--text-secondary, #9ca3af);
      }

      .footer-nav-col a:hover {
        color: var(--primary-color, #60a5fa);
      }
    }

    /* Reduced motion */
    @media (prefers-reduced-motion: reduce) {
      *,
      *::before,
      *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
      }
    }

    /* Screen reader only */
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }
  `]
})
export class LandingPageComponent {
  readonly features = signal([
    {
      id: 'analytics',
      title: 'Advanced Analytics',
      titleKey: 'landing.features.analytics.title',
      description: 'Real-time market data, customizable charts, and deep portfolio insights powered by institutional-grade analytics.',
      descKey: 'landing.features.analytics.desc',
      icon: `<path d="M18 20V10M12 20V4M6 20v-6"></path>`,
      gradient: 'linear-gradient(135deg, #3b82f6, #1d4ed8)'
    },
    {
      id: 'ai',
      title: 'AI Trading Assistant',
      titleKey: 'landing.features.ai.title',
      description: 'Get personalized trade ideas, risk analysis, and portfolio optimization recommendations from our AI models.',
      descKey: 'landing.features.ai.desc',
      icon: `<path d="M12 8V4H8V8H4V12H8V16H12V20H16V16H20V12H16V8H12Z"></path>`,
      gradient: 'linear-gradient(135deg, #8b5cf6, #7c3aed)'
    },
    {
      id: 'execution',
      title: 'Lightning Execution',
      titleKey: 'landing.features.execution.title',
      description: 'Sub-millisecond order routing with smart order routing across 20+ venues. Never miss a fill again.',
      descKey: 'landing.features.execution.desc',
      icon: `<path d="M13 2L3 14H12L11 22L21 10H12L13 2Z"></path>`,
      gradient: 'linear-gradient(135deg, #10b981, #059669)'
    },
    {
      id: 'risk',
      title: 'Risk Management',
      titleKey: 'landing.features.risk.title',
      description: 'Automated position sizing, stop-loss management, and portfolio-level risk controls with real-time alerts.',
      descKey: 'landing.features.risk.desc',
      icon: `<path d="M12 22S8 14 8 10V5L12 3L16 10V22"></path><path d="M12 14V11"></path><path d="M8 14H16"></path>`,
      gradient: 'linear-gradient(135deg, #f59e0b, #d97706)'
    },
    {
      id: 'automation',
      title: 'Strategy Automation',
      titleKey: 'landing.features.automation.title',
      description: 'Build, backtest, and deploy algorithmic strategies with our visual strategy builder — no coding required.',
      descKey: 'landing.features.automation.desc',
      icon: `<path d="M12 2L2 7L12 12L22 7L12 2Z"></path><path d="M2 17L12 22L22 17"></path><path d="M2 12L12 17L22 12"></path>`,
      gradient: 'linear-gradient(135deg, #ec4899, #db2777)'
    },
    {
      id: 'security',
      title: 'Enterprise Security',
      titleKey: 'landing.features.security.title',
      description: 'SOC 2 Type II certified, end-to-end encryption, hardware security keys, and institutional-grade custody.',
      descKey: 'landing.features.security.desc',
      icon: `<path d="M12 22S8 14 8 10V5L12 3L16 10V22"></path><path d="M12 14V11"></path><path d="M8 14H16"></path>`,
      gradient: 'linear-gradient(135deg, #6366f1, #4f46e5)'
    }
  ]);

  readonly aiFeatures = signal([
    { key: 'landing.ai.feature1', text: 'Real-time portfolio risk analysis and optimization suggestions' },
    { key: 'landing.ai.feature2', text: 'Natural language queries — ask about positions, risk, or market events' },
    { key: 'landing.ai.feature3', text: 'Automated trade idea generation based on your strategy and risk profile' },
    { key: 'landing.ai.feature4', text: 'Smart alerts for unusual activity, earnings, and macro events' },
    { key: 'landing.ai.feature5', text: 'Backtesting assistant — describe a strategy in plain English' }
  ]);

  readonly stats = signal([
    { key: 'users', label: 'Active Traders', count: 50000, formatted: '50K+' },
    { key: 'volume', label: 'Monthly Volume', count: 2500000000, formatted: '$2.5B+' },
    { key: 'uptime', label: 'Platform Uptime', count: 9999, formatted: '99.99%' },
    { key: 'assets', label: 'Supported Assets', count: 500, formatted: '500+' }
  ]);
}