import { signal, computed } from '@angular/core';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '@app/shared/components/navbar/navbar';

@Component({
  selector: 'app-ai-features-page',
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent],
  template: `
    <app-navbar />
    <main class="page-content" role="main">
      <section class="page-hero">
        <div class="container">
          <div class="hero-badge" i18n="@@ai.hero.badge">Powered by GPT-4 & Custom Models</div>
          <h1 i18n="@@ai.hero.title">Your AI Trading Assistant</h1>
          <p class="page-description" i18n="@@ai.hero.description">
            Get real-time insights, risk analysis, and trade recommendations tailored to your portfolio. 
            Our AI understands market context and your personal strategy.
          </p>
        </div>
      </section>
      <section class="ai-capabilities">
        <div class="container">
          <header class="section-header">
            <h2 i18n="@@ai.capabilities.title">What the AI Can Do</h2>
            <p i18n="@@ai.capabilities.subtitle">Comprehensive intelligent assistance across your entire trading workflow</p>
          </header>
          <div class="capabilities-grid">
            <article class="capability-card" *ngFor="let capability of capabilities()">
              <div class="capability-icon" [style.background]="capability.gradient">
                <svg [innerHTML]="capability.icon"></svg>
              </div>
              <h3 [attr.data-i18n]="capability.titleKey">{{ capability.title }}</h3>
              <p [attr.data-i18n]="capability.descKey">{{ capability.description }}</p>
              <ul class="capability-features">
                <li *ngFor="let feature of capability.features" [attr.data-i18n]="feature.key">{{ feature.text }}</li>
              </ul>
            </article>
          </div>
        </div>
      </section>
      <section class="ai-workflow">
        <div class="container">
          <header class="section-header">
            <h2 i18n="@@ai.workflow.title">How It Works</h2>
            <p i18n="@@ai.workflow.subtitle">Seamless integration into your trading routine</p>
          </header>
          <div class="workflow-steps">
            <article class="workflow-step" *ngFor="let step of workflowSteps(); let i = index">
              <div class="step-number">{{ i + 1 }}</div>
              <div class="step-content">
                <h3 [attr.data-i18n]="step.titleKey">{{ step.title }}</h3>
                <p [attr.data-i18n]="step.descKey">{{ step.description }}</p>
              </div>
              <div class="step-visual" [style.background]="step.gradient" aria-hidden="true"></div>
            </article>
          </div>
        </div>
      </section>
      <section class="ai-chat-demo">
        <div class="container">
          <header class="section-header">
            <h2 i18n="@@ai.chatDemo.title">Live Chat Preview</h2>
            <p i18n="@@ai.chatDemo.subtitle">See the AI assistant in action</p>
          </header>
          <div class="chat-demo">
            <div class="chat-window">
              <div class="chat-header">
                <div class="chat-dots"><span></span><span></span><span></span></div>
                <span class="chat-title" i18n="@@ai.chatDemo.chatTitle">AI Trading Assistant</span>
                <div class="chat-status online" i18n="@@ai.chatDemo.status">Online</div>
              </div>
              <div class="chat-messages">
                <div class="message system">
                  <div class="message-content">
                    <p i18n="@@ai.chatDemo.welcome">👋 Hi! I'm your AI trading assistant. How can I help you today?</p>
                  </div>
                </div>
                <div class="message user">
                  <div class="message-avatar">U</div>
                  <div class="message-content">
                    <p i18n="@@ai.chatDemo.user1">What's my current portfolio risk exposure?</p>
                  </div>
                </div>
                <div class="message assistant">
                  <div class="message-avatar">AI</div>
                  <div class="message-content">
                    <p i18n="@@ai.chatDemo.ai1">Your portfolio has moderate risk (6.2/10). Top concentrations: Tech 35%, Crypto 28%. Would you like me to suggest rebalancing?</p>
                  </div>
                </div>
                <div class="message user">
                  <div class="message-avatar">U</div>
                  <div class="message-content">
                    <p i18n="@@ai.chatDemo.user2">Yes, show me the rebalancing recommendation</p>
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
        </div>
      </section>
      <section class="cta-section">
        <div class="container">
          <div class="cta-content">
            <h2 i18n="@@ai.cta.title">Ready to trade with AI?</h2>
            <p i18n="@@ai.cta.description">Start your free trial and experience the future of intelligent trading</p>
            <a routerLink="/signup" class="btn btn-primary btn-lg" i18n="@@ai.cta.button">Start Free Trial</a>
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

    .ai-capabilities {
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

    .capabilities-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 1.5rem;
    }

    .capability-card {
      padding: 2rem;
      background: var(--surface-color, #fff);
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 1rem;
      transition: all 0.3s ease;
    }

    .capability-card:hover {
      border-color: var(--primary-color, #3b82f6);
      box-shadow: 0 20px 40px -12px rgba(59, 130, 246, 0.15);
      transform: translateY(-4px);
    }

    .capability-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 56px;
      height: 56px;
      border-radius: 1rem;
      margin-bottom: 1.25rem;
    }

    .capability-icon svg {
      width: 28px;
      height: 28px;
      color: white;
    }

    .capability-card h3 {
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--text-primary, #111827);
      margin: 0 0 0.75rem;
    }

    .capability-card p {
      font-size: 1rem;
      line-height: 1.6;
      color: var(--text-secondary, #6b7280);
      margin: 0 0 1.5rem;
    }

    .capability-features {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .capability-features li {
      display: flex;
      align-items: flex-start;
      gap: 0.5rem;
      font-size: 0.9375rem;
      color: var(--text-secondary, #6b7280);
    }

    .capability-features li::before {
      content: '→';
      flex-shrink: 0;
      color: var(--primary-color, #3b82f6);
      font-weight: 700;
    }

    .ai-workflow {
      padding: 6rem 0;
      background: linear-gradient(180deg, var(--surface-color, #fff) 0%, color-mix(in srgb, var(--primary-color, #3b82f6) 3%, transparent) 100%);
    }

    .workflow-steps {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 2rem;
      max-width: 1000px;
      margin: 0 auto;
    }

    .workflow-step {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 1rem;
      padding: 2rem;
      background: var(--surface-color, #fff);
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 1rem;
      position: relative;
    }

    .step-number {
      width: 48px;
      height: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--surface-hover, #f3f4f6);
      border-radius: 50%;
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--primary-color, #3b82f6);
    }

    .step-content {
      flex: 1;
    }

    .step-content h3 {
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--text-primary, #111827);
      margin: 0 0 0.5rem;
    }

    .step-content p {
      font-size: 1rem;
      line-height: 1.6;
      color: var(--text-secondary, #6b7280);
      margin: 0;
    }

    .step-visual {
      width: 100%;
      height: 120px;
      border-radius: 0.75rem;
      margin-top: 1rem;
    }

    .ai-chat-demo {
      padding: 6rem 0;
      background: linear-gradient(180deg, var(--surface-color, #fff) 0%, color-mix(in srgb, var(--accent-color, #8b5cf6) 3%, transparent) 100%);
    }

    .chat-demo {
      max-width: 500px;
      margin: 0 auto;
    }

    .chat-window {
      background: var(--surface-color, #fff);
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 1rem;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
      overflow: hidden;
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
      flex: 1;
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--text-primary, #111827);
    }

    .chat-status {
      font-size: 0.6875rem;
      font-weight: 600;
      padding: 0.125rem 0.5rem;
      border-radius: 9999px;
    }

    .chat-status.online {
      background: color-mix(in srgb, var(--success-color, #10b981) 10%, transparent);
      color: var(--success-color, #10b981);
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

    .message.system {
      align-self: center;
      max-width: 90%;
    }

    .message.system .message-content {
      padding: 0.75rem 1rem;
      background: var(--primary-light, #dbeafe);
      border-radius: 1rem;
      color: var(--primary-dark, #1d4ed8);
      font-size: 0.875rem;
      text-align: center;
    }

    .message.user {
      align-self: flex-end;
      flex-direction: row-reverse;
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

    @media (prefers-color-scheme: dark) {
      .workflow-step {
        background: var(--surface-color, #1f2937);
        border-color: var(--border-color, #374151);
      }

      .step-number {
        background: var(--surface-hover, #374151);
      }
    }
  `]
})
export class AiFeaturesPageComponent {
  readonly capabilities = signal([
    {
      title: 'Portfolio Risk Analysis',
      titleKey: 'ai.capabilities.risk.title',
      description: 'Real-time portfolio risk assessment with factor-based models and stress testing.',
      descKey: 'ai.capabilities.risk.desc',
      features: [
        { key: 'ai.capabilities.risk.feat1', text: 'Factor-based risk decomposition' },
        { key: 'ai.capabilities.risk.feat2', text: 'Historical & Monte Carlo stress testing' },
        { key: 'ai.capabilities.risk.feat3', text: 'Concentration & correlation alerts' },
        { key: 'ai.capabilities.risk.feat4', text: 'Regulatory capital estimates' }
      ],
      icon: `<path d="M12 22S8 14 8 10V5L12 3L16 10V22"></path><path d="M12 14V11"></path><path d="M8 14H16"></path>`,
      gradient: 'linear-gradient(135deg, #ef4444, #dc2626)'
    },
    {
      title: 'Trade Idea Generation',
      titleKey: 'ai.capabilities.ideas.title',
      description: 'AI-generated trade ideas based on your strategy, risk profile, and market regime.',
      descKey: 'ai.capabilities.ideas.desc',
      features: [
        { key: 'ai.capabilities.ideas.feat1', text: 'Strategy-aligned opportunity scanning' },
        { key: 'ai.capabilities.ideas.feat2', text: 'Entry/exit timing with probability estimates' },
        { key: 'ai.capabilities.ideas.feat3', text: 'Position sizing with Kelly criterion' },
        { key: 'ai.capabilities.ideas.feat4', text: 'Multi-venue execution routing' }
      ],
      icon: `<path d="M12 2L2 7L12 12L22 7L12 2Z"></path><path d="M2 17L12 22L22 17"></path>`,
      gradient: 'linear-gradient(135deg, #10b981, #059669)'
    },
    {
      title: 'Natural Language Queries',
      titleKey: 'ai.capabilities.nlq.title',
      description: 'Ask questions about your portfolio, markets, or strategies in plain English.',
      descKey: 'ai.capabilities.nlq.desc',
      features: [
        { key: 'ai.capabilities.nlq.feat1', text: 'Portfolio analytics via chat' },
        { key: 'ai.capabilities.nlq.feat2', text: 'Market regime explanations' },
        { key: 'ai.capabilities.nlq.feat3', text: 'Earnings & macro event summaries' },
        { key: 'ai.capabilities.nlq.feat4', text: 'Strategy backtest explanations' }
      ],
      icon: `<path d="M21 15A2 2 0 0 1 19.24 15.84L12 21.67 4.76 15.84A2 2 0 0 1 3 15V9A2 2 0 0 1 4.76 8.16L12 2.33 19.24 8.16A2 2 0 0 1 21 9V15Z"></path><path d="M15 9V9A2 2 0 0 0 9 9"></path>`,
      gradient: 'linear-gradient(135deg, #3b82f6, #1d4ed8)'
    },
    {
      title: 'Automated Rebalancing',
      titleKey: 'ai.capabilities.rebalance.title',
      description: 'Smart portfolio rebalancing with tax awareness and transaction cost optimization.',
      descKey: 'ai.capabilities.rebalance.desc',
      features: [
        { key: 'ai.capabilities.rebalance.feat1', text: 'Tax-loss harvesting integration' },
        { key: 'ai.capabilities.rebalance.feat2', text: 'Transaction cost minimization' },
        { key: 'ai.capabilities.rebalance.feat3', text: 'Drift threshold alerts' },
        { key: 'ai.capabilities.rebalance.feat4', text: 'One-click execution with confirmation' }
      ],
      icon: `<path d="M13 2L3 14H12L11 22L21 10H12L13 2Z"></path>`,
      gradient: 'linear-gradient(135deg, #8b5cf6, #7c3aed)'
    },
    {
      title: 'Smart Alerts',
      titleKey: 'ai.capabilities.alerts.title',
      description: 'Intelligent notifications for unusual activity, earnings, macro events, and risk breaches.',
      descKey: 'ai.capabilities.alerts.desc',
      features: [
        { key: 'ai.capabilities.alerts.feat1', text: 'Anomaly detection on positions' },
        { key: 'ai.capabilities.alerts.feat2', text: 'Earnings & guidance previews' },
        { key: 'ai.capabilities.alerts.feat3', text: 'Macro event impact assessments' },
        { key: 'ai.capabilities.alerts.feat4', text: 'Multi-channel delivery (push, email, SMS)' }
      ],
      icon: `<path d="M18 8A6 6 0 0 0 6 8C4.89 8 4 8.89 4 10V18A2 2 0 0 0 6 20H18A2 2 0 0 0 20 18V10C20 8.89 19.11 8 18 8Z"></path><path d="M13.73 21A2 2 0 0 1 12 23A2 2 0 0 1 10.27 21"></path><path d="M12.66 14.23A4 4 0 0 0 12 12.23"></path>`,
      gradient: 'linear-gradient(135deg, #f59e0b, #d97706)'
    },
    {
      title: 'Backtesting Assistant',
      titleKey: 'ai.capabilities.backtest.title',
      description: 'Describe a strategy in plain English — the AI builds, tests, and explains the results.',
      descKey: 'ai.capabilities.backtest.desc',
      features: [
        { key: 'ai.capabilities.backtest.feat1', text: 'Natural language strategy description' },
        { key: 'ai.capabilities.backtest.feat2', text: 'Walk-forward optimization' },
        { key: 'ai.capabilities.backtest.feat3', text: 'Monte Carlo robustness testing' },
        { key: 'ai.capabilities.backtest.feat4', text: 'Performance attribution & explanation' }
      ],
      icon: `<path d="M12 2L2 7L12 12L22 7L12 2Z"></path><path d="M2 17L12 22L22 17"></path>`,
      gradient: 'linear-gradient(135deg, #ec4899, #db2777)'
    }
  ]);

  readonly workflowSteps = signal([
    {
      title: 'Connect Your Account',
      titleKey: 'ai.workflow.step1.title',
      description: 'Securely link your brokerage or exchange via API. Read-only or trading permissions — you choose.',
      descKey: 'ai.workflow.step1.desc',
      gradient: 'linear-gradient(135deg, #3b82f6, #1d4ed8)'
    },
    {
      title: 'Set Your Preferences',
      titleKey: 'ai.workflow.step2.title',
      description: 'Define risk tolerance, strategy preferences, asset universe, and notification channels.',
      descKey: 'ai.workflow.step2.desc',
      gradient: 'linear-gradient(135deg, #8b5cf6, #7c3aed)'
    },
    {
      title: 'Start Chatting',
      titleKey: 'ai.workflow.step3.title',
      description: 'Ask questions, get trade ideas, request risk analysis — all in natural language.',
      descKey: 'ai.workflow.step3.desc',
      gradient: 'linear-gradient(135deg, #10b981, #059669)'
    },
    {
      title: 'Execute with Confidence',
      titleKey: 'ai.workflow.step4.title',
      description: 'Review AI recommendations, adjust parameters, and execute with one click — or auto-trade.',
      descKey: 'ai.workflow.step4.desc',
      gradient: 'linear-gradient(135deg, #f59e0b, #d97706)'
    }
  ]);
}