import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../../shared/components/navbar/navbar';

@Component({
  selector: 'app-signup-page',
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent],
  template: `
    <app-navbar />
    <main class="auth-page" role="main">
      <div class="auth-container">
        <div class="auth-card">
          <header class="auth-header">
            <h1 i18n="@@auth.signup.title">Create your account</h1>
            <p i18n="@@auth.signup.subtitle">Start trading smarter with MogTrade</p>
          </header>
          <form class="auth-form" (ngSubmit)="onSubmit($event)">
            <div class="form-row">
              <div class="form-group">
                <label for="firstName" i18n="@@auth.signup.firstNameLabel">First name</label>
                <input type="text" id="firstName" class="form-input" placeholder="John" required autocomplete="given-name">
              </div>
              <div class="form-group">
                <label for="lastName" i18n="@@auth.signup.lastNameLabel">Last name</label>
                <input type="text" id="lastName" class="form-input" placeholder="Doe" required autocomplete="family-name">
              </div>
            </div>
            <div class="form-group">
              <label for="email" i18n="@@auth.signup.emailLabel">Email</label>
              <input type="email" id="email" class="form-input" placeholder="you@example.com" required autocomplete="email">
            </div>
            <div class="form-group">
              <div class="form-row">
                <label for="password" i18n="@@auth.signup.passwordLabel">Password</label>
              </div>
              <input type="password" id="password" class="form-input" placeholder="••••••••" required autocomplete="new-password" minlength="8">
              <span class="form-hint" i18n="@@auth.signup.passwordHint">At least 8 characters</span>
            </div>
            <div class="form-group">
              <label for="confirmPassword" i18n="@@auth.signup.confirmPasswordLabel">Confirm password</label>
              <input type="password" id="confirmPassword" class="form-input" placeholder="••••••••" required autocomplete="new-password">
            </div>
            <div class="form-group">
              <label class="checkbox-label">
                <input type="checkbox" class="checkbox" required />
                <span i18n="@@auth.signup.terms">I agree to the <a href="/terms" target="_blank">Terms of Service</a> and <a href="/privacy" target="_blank">Privacy Policy</a></span>
              </label>
            </div>
            <button type="submit" class="btn btn-primary btn-block" i18n="@@auth.signup.submit">Create account</button>
          </form>
          <div class="auth-divider">
            <span i18n="@@auth.signup.or">or continue with</span>
          </div>
          <div class="auth-social">
            <button type="button" class="btn btn-outline btn-social" i18n="@@auth.signup.google">
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span>Google</span>
            </button>
            <button type="button" class="btn btn-outline btn-social" i18n="@@auth.signup.github">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
              <span>GitHub</span>
            </button>
          </div>
        </div>
        <p class="auth-footer">
          <span i18n="@@auth.signup.hasAccount">Already have an account?</span>
          <a routerLink="/login" i18n="@@auth.signup.signIn">Sign in</a>
        </p>
      </div>
    </main>
  `,
  styles: [`
    .auth-page {
      min-height: calc(100vh - 64px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 2rem 1.5rem;
      background: var(--surface-color, #fff);
    }

    .auth-container {
      width: 100%;
      max-width: 420px;
    }

    .auth-card {
      background: var(--surface-color, #fff);
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 1rem;
      padding: 2.5rem;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    }

    .auth-header {
      text-align: center;
      margin-bottom: 2rem;
    }

    .auth-header h1 {
      font-size: 1.75rem;
      font-weight: 700;
      color: var(--text-primary, #111827);
      margin: 0 0 0.5rem;
    }

    .auth-header p {
      color: var(--text-secondary, #6b7280);
      margin: 0;
    }

    .auth-form {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    label {
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--text-primary, #111827);
    }

    .form-input {
      width: 100%;
      padding: 0.75rem 1rem;
      font-size: 1rem;
      font-family: inherit;
      color: var(--text-primary, #111827);
      background: var(--surface-color, #fff);
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 0.5rem;
      outline: none;
      transition: all 0.15s ease;
    }

    .form-input::placeholder {
      color: var(--text-muted, #9ca3af);
    }

    .form-input:hover {
      border-color: var(--primary-color, #3b82f6);
    }

    .form-input:focus {
      border-color: var(--primary-color, #3b82f6);
      box-shadow: 0 0 0 3px var(--primary-light, #dbeafe);
    }

    .form-hint {
      font-size: 0.75rem;
      color: var(--text-muted, #9ca3af);
    }

    .checkbox-label {
      display: flex;
      align-items: flex-start;
      gap: 0.5rem;
      font-size: 0.875rem;
      color: var(--text-secondary, #6b7280);
      cursor: pointer;
      line-height: 1.5;
    }

    .checkbox {
      width: 18px;
      height: 18px;
      accent-color: var(--primary-color, #3b82f6);
      margin-top: 0.125rem;
      flex-shrink: 0;
    }

    .checkbox-label a {
      color: var(--primary-color, #3b82f6);
      text-decoration: none;
    }

    .checkbox-label a:hover {
      text-decoration: underline;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      font-weight: 600;
      border-radius: 0.5rem;
      border: 1px solid transparent;
      cursor: pointer;
      transition: all 0.15s ease;
      text-decoration: none;
    }

    .btn-block {
      width: 100%;
    }

    .btn-primary {
      background: var(--primary-color, #3b82f6);
      color: white;
      padding: 0.75rem 1.5rem;
      font-size: 1rem;
    }

    .btn-primary:hover {
      background: var(--primary-dark, #2563eb);
    }

    .btn-outline {
      background: transparent;
      color: var(--text-primary, #111827);
      border-color: var(--border-color, #e5e7eb);
      padding: 0.625rem 1.25rem;
      font-size: 0.875rem;
    }

    .btn-outline:hover {
      background: var(--surface-hover, #f3f4f6);
      border-color: var(--primary-color, #3b82f6);
    }

    .btn-social {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      width: 100%;
    }

    .auth-divider {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin: 1.5rem 0;
      color: var(--text-muted, #9ca3af);
      font-size: 0.875rem;
    }

    .auth-divider::before,
    .auth-divider::after {
      content: '';
      flex: 1;
      height: 1px;
      background: var(--border-color, #e5e7eb);
    }

    .auth-social {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      margin-bottom: 1.5rem;
    }

    .auth-footer {
      text-align: center;
      font-size: 0.875rem;
      color: var(--text-secondary, #6b7280);
      margin: 0;
    }

    .auth-footer a {
      color: var(--primary-color, #3b82f6);
      font-weight: 500;
      text-decoration: none;
    }

    .auth-footer a:hover {
      text-decoration: underline;
    }

    @media (prefers-color-scheme: dark) {
      .auth-card {
        background: var(--surface-color, #1f2937);
        border-color: var(--border-color, #374151);
      }

      .form-input {
        background: var(--surface-color, #1f2937);
        border-color: var(--border-color, #374151);
      }

      .form-input:hover {
        border-color: var(--primary-color, #60a5fa);
      }

      .form-input:focus {
        border-color: var(--primary-color, #60a5fa);
        box-shadow: 0 0 0 3px var(--primary-light, #1e3a5f);
      }

      .btn-outline {
        border-color: var(--border-color, #374151);
      }

      .btn-outline:hover {
        background: var(--surface-hover, #374151);
      }
    }
  `]
})
export class SignupPageComponent {
  onSubmit(event: Event): void {
    event.preventDefault();
    console.log('Signup submitted');
  }
}