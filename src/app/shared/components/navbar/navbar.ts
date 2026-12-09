import { Component, inject, signal, computed, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { ThemeSwitcherComponent } from '../theme-switcher/theme-switcher';
import { SearchModalComponent } from '../search-modal/search-modal';
import { LocaleSwitcherComponent } from '../locale-switcher/locale-switcher';
import { LocaleService, LocaleInfo } from '../../../core/i18n/locale.service';
import { ThemeService } from '../../../core/theme/theme.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
    ThemeSwitcherComponent,
    SearchModalComponent,
    LocaleSwitcherComponent
  ],
  template: `
    <nav class="navbar" role="navigation" aria-label="Main navigation">
      <div class="navbar-container">
        <!-- Left side: Logo + Menu -->
        <div class="navbar-left">
          <a
            routerLink="/"
            class="navbar-logo"
            aria-label="MogTrade Home"
            routerLinkActive="active"
            [routerLinkActiveOptions]="{ exact: true }"
          >
            <svg class="logo-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <rect width="32" height="32" rx="8" fill="currentColor"></rect>
              <path d="M8 16L14 22L24 10" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path>
            </svg>
            <span class="logo-text">MogTrade</span>
          </a>

          <!-- Desktop navigation links -->
          <div class="navbar-menu desktop-only" role="menubar">
            <a routerLink="/features" routerLinkActive="active" class="nav-link" role="menuitem">Features</a>
            <a routerLink="/pricing" routerLinkActive="active" class="nav-link" role="menuitem">Pricing</a>
            <a routerLink="/docs" routerLinkActive="active" class="nav-link" role="menuitem">Docs</a>
            <a routerLink="/about" routerLinkActive="active" class="nav-link" role="menuitem">About</a>
          </div>

          <!-- Mobile hamburger menu button -->
          <button
            type="button"
            class="navbar-hamburger mobile-only"
            [attr.aria-expanded]="mobileMenuOpen()"
            [attr.aria-controls]="'mobile-menu'"
            [attr.aria-label]="mobileMenuOpen() ? 'Close menu' : 'Open menu'"
            (click)="toggleMobileMenu()"
          >
            @if (!mobileMenuOpen()) {
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            } @else {
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            }
          </button>
        </div>

        <!-- Right side: Search, Login, Sign Up, Theme, Language -->
        <div class="navbar-right">
          <!-- Search trigger -->
          <button
            type="button"
            class="navbar-action-btn"
            (click)="searchModal.open()"
            aria-label="Search (⌘K)"
            title="Search (⌘K)"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <span class="action-shortcut desktop-only">⌘K</span>
          </button>

          <!-- Auth buttons -->
          <div class="navbar-auth desktop-only">
            <a routerLink="/login" class="btn btn-ghost nav-auth-btn">Log in</a>
            <a routerLink="/signup" class="btn btn-primary nav-auth-btn">Sign up</a>
          </div>

          <!-- Theme switcher -->
          <app-theme-switcher />

          <!-- Language switcher -->
          <div class="lang-switcher-wrapper">
            <app-locale-switcher />
          </div>

          <!-- Mobile auth buttons (inside mobile menu) -->
          <div class="navbar-auth mobile-only mobile-menu-auth">
            <a routerLink="/login" class="btn btn-ghost nav-auth-btn" (click)="closeMobileMenu()">Log in</a>
            <a routerLink="/signup" class="btn btn-primary nav-auth-btn" (click)="closeMobileMenu()">Sign up</a>
          </div>
        </div>
      </div>

      <!-- Mobile menu drawer -->
      @if (mobileMenuOpen()) {
        <div class="mobile-menu-overlay" (click)="closeMobileMenu()" aria-hidden="true"></div>
        <div id="mobile-menu" class="mobile-menu-drawer" role="navigation" aria-label="Mobile menu">
          <div class="mobile-menu-content">
            <nav class="mobile-nav-links">
              <a routerLink="/features" routerLinkActive="active" class="mobile-nav-link" (click)="closeMobileMenu()">Features</a>
              <a routerLink="/pricing" routerLinkActive="active" class="mobile-nav-link" (click)="closeMobileMenu()">Pricing</a>
              <a routerLink="/docs" routerLinkActive="active" class="mobile-nav-link" (click)="closeMobileMenu()">Docs</a>
              <a routerLink="/about" routerLinkActive="active" class="mobile-nav-link" (click)="closeMobileMenu()">About</a>
            </nav>
            <div class="mobile-menu-divider"></div>
            <div class="mobile-menu-actions">
              <button type="button" class="btn btn-outline w-full" (click)="searchModal.open(); closeMobileMenu()">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="mr-2" aria-hidden="true">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                Search
              </button>
            </div>
          </div>
        </div>
      }

      <!-- Search Modal -->
      <app-search-modal #searchModal />
    </nav>
  `,
  styles: [`
    .navbar {
      position: sticky;
      top: 0;
      z-index: 1000;
      background: var(--surface-color, #fff);
      border-bottom: 1px solid var(--border-color, #e5e7eb);
      backdrop-filter: blur(8px);
      background: color-mix(in srgb, var(--surface-color, #fff) 90%, transparent);
    }

    .navbar-container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 1.5rem;
      height: 64px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1.5rem;
    }

    .navbar-left {
      display: flex;
      align-items: center;
      gap: 2rem;
      flex: 1;
    }

    .navbar-logo {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      text-decoration: none;
      color: var(--text-primary, #111827);
      font-weight: 700;
      font-size: 1.25rem;
      transition: opacity 0.15s ease;
    }

    .navbar-logo:hover {
      opacity: 0.8;
    }

    .navbar-logo:focus-visible {
      outline: 2px solid var(--primary-color, #3b82f6);
      outline-offset: 4px;
      border-radius: 0.375rem;
    }

    .logo-icon {
      width: 32px;
      height: 32px;
      color: var(--primary-color, #3b82f6);
    }

    .logo-text {
      letter-spacing: -0.02em;
    }

    .navbar-menu {
      display: flex;
      align-items: center;
      gap: 0.25rem;
    }

    .nav-link {
      display: flex;
      align-items: center;
      padding: 0.5rem 0.875rem;
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--text-secondary, #6b7280);
      text-decoration: none;
      border-radius: 0.5rem;
      transition: all 0.15s ease;
    }

    .nav-link:hover {
      color: var(--text-primary, #111827);
      background: var(--surface-hover, #f3f4f6);
    }

    .nav-link.active {
      color: var(--primary-color, #3b82f6);
      background: var(--primary-light, #dbeafe);
    }

    .nav-link:focus-visible {
      outline: 2px solid var(--primary-color, #3b82f6);
      outline-offset: 2px;
    }

    .navbar-hamburger {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      border: none;
      background: transparent;
      border-radius: 0.5rem;
      color: var(--text-secondary, #6b7280);
      cursor: pointer;
      transition: all 0.15s ease;
    }

    .navbar-hamburger:hover {
      background: var(--surface-hover, #f3f4f6);
      color: var(--text-primary, #111827);
    }

    .navbar-hamburger:focus-visible {
      outline: 2px solid var(--primary-color, #3b82f6);
      outline-offset: 2px;
    }

    .navbar-right {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      flex-shrink: 0;
    }

    .navbar-action-btn {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem 0.875rem;
      font-size: 0.8125rem;
      font-weight: 500;
      color: var(--text-secondary, #6b7280);
      background: var(--surface-color, #fff);
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 0.5rem;
      cursor: pointer;
      transition: all 0.15s ease;
    }

    .navbar-action-btn:hover {
      border-color: var(--primary-color, #3b82f6);
      background: var(--surface-hover, #f3f4f6);
      color: var(--text-primary, #111827);
    }

    .navbar-action-btn:focus-visible {
      outline: 2px solid var(--primary-color, #3b82f6);
      outline-offset: 2px;
    }

    .action-shortcut {
      font-size: 0.6875rem;
      font-family: inherit;
      color: var(--text-muted, #9ca3af);
      background: var(--surface-hover, #f3f4f6);
      padding: 0.125rem 0.375rem;
      border-radius: 0.25rem;
    }

    .navbar-auth {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .nav-auth-btn {
      padding: 0.5rem 1rem;
      font-size: 0.875rem;
      font-weight: 500;
      border-radius: 0.5rem;
      text-decoration: none;
      transition: all 0.15s ease;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      padding: 0.5rem 1rem;
      font-size: 0.875rem;
      font-weight: 500;
      border-radius: 0.5rem;
      border: 1px solid transparent;
      cursor: pointer;
      transition: all 0.15s ease;
      text-decoration: none;
    }

    .btn:focus-visible {
      outline: 2px solid var(--primary-color, #3b82f6);
      outline-offset: 2px;
    }

    .btn-primary {
      background: var(--primary-color, #3b82f6);
      color: white;
      border-color: var(--primary-color, #3b82f6);
    }

    .btn-primary:hover {
      background: var(--primary-dark, #2563eb);
      border-color: var(--primary-dark, #2563eb);
    }

    .btn-ghost {
      background: transparent;
      color: var(--text-secondary, #6b7280);
      border-color: transparent;
    }

    .btn-ghost:hover {
      background: var(--surface-hover, #f3f4f6);
      color: var(--text-primary, #111827);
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

    .w-full {
      width: 100%;
    }

    .lang-switcher-wrapper {
      display: flex;
      align-items: center;
    }

    /* Mobile menu */
    .mobile-menu-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.5);
      backdrop-filter: blur(4px);
      z-index: 1050;
      animation: fadeIn 0.2s ease-out;
    }

    .mobile-menu-drawer {
      position: fixed;
      top: 0;
      right: 0;
      bottom: 0;
      width: 100%;
      max-width: 320px;
      background: var(--surface-color, #fff);
      box-shadow: -25px 0 50px -12px rgba(0, 0, 0, 0.25);
      z-index: 1060;
      display: flex;
      flex-direction: column;
      animation: slideInRight 0.3s ease-out;
      overflow-y: auto;
    }

    @keyframes slideInRight {
      from {
        opacity: 0;
        transform: translateX(100%);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    .mobile-menu-content {
      flex: 1;
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
    }

    .mobile-nav-links {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      margin-bottom: 1.5rem;
    }

    .mobile-nav-link {
      display: flex;
      align-items: center;
      padding: 0.875rem 1rem;
      font-size: 1rem;
      font-weight: 500;
      color: var(--text-primary, #111827);
      text-decoration: none;
      border-radius: 0.5rem;
      transition: all 0.15s ease;
    }

    .mobile-nav-link:hover {
      background: var(--surface-hover, #f3f4f6);
      color: var(--primary-color, #3b82f6);
    }

    .mobile-nav-link.active {
      background: var(--primary-light, #dbeafe);
      color: var(--primary-color, #3b82f6);
    }

    .mobile-menu-divider {
      height: 1px;
      background: var(--border-color, #e5e7eb);
      margin-bottom: 1.5rem;
    }

    .mobile-menu-actions {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .mobile-menu-auth {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      width: 100%;
    }

    .mobile-menu-auth .nav-auth-btn {
      width: 100%;
      text-align: center;
    }

    /* Responsive utilities */
    .desktop-only {
      display: flex;
    }

    .mobile-only {
      display: none;
    }

    @media (max-width: 768px) {
      .navbar-container {
        padding: 0 1rem;
        height: 56px;
      }

      .desktop-only {
        display: none !important;
      }

      .mobile-only {
        display: flex !important;
      }

      .navbar-menu {
        display: none;
      }

      .navbar-auth.desktop-only {
        display: none;
      }

      .navbar-left {
        gap: 1rem;
      }

      .logo-text {
        font-size: 1.125rem;
      }

      .navbar-action-btn .action-shortcut {
        display: none;
      }

      .navbar-action-btn {
        padding: 0.5rem;
      }
    }

    @media (prefers-color-scheme: dark) {
      .navbar {
        background: color-mix(in srgb, var(--surface-color, #1f2937) 90%, transparent);
        border-color: var(--border-color, #374151);
      }

      .nav-link:hover {
        background: var(--surface-hover, #374151);
      }

      .nav-link.active {
        background: var(--primary-light, #1e3a5f);
      }

      .navbar-action-btn {
        background: var(--surface-color, #1f2937);
        border-color: var(--border-color, #374151);
      }

      .navbar-action-btn:hover {
        background: var(--surface-hover, #374151);
      }

      .btn-ghost:hover {
        background: var(--surface-hover, #374151);
      }

      .btn-outline {
        border-color: var(--border-color, #374151);
      }

      .btn-outline:hover {
        background: var(--surface-hover, #374151);
      }

      .mobile-menu-drawer {
        background: var(--surface-color, #1f2937);
      }

      .mobile-nav-link:hover {
        background: var(--surface-hover, #374151);
      }

      .mobile-nav-link.active {
        background: var(--primary-light, #1e3a5f);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .navbar,
      .navbar-action-btn,
      .nav-link,
      .mobile-menu-overlay,
      .mobile-menu-drawer,
      .mobile-nav-link {
        animation: none;
        transition: none;
      }
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
  `]
})
export class NavbarComponent implements OnInit {
  readonly router = inject(Router);
  readonly localeService = inject(LocaleService);
  readonly themeService = inject(ThemeService);
  readonly searchModal = inject(SearchModalComponent);

  mobileMenuOpen = signal(false);
  scrolled = signal(false);

  ngOnInit(): void {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.closeMobileMenu();
    });

    // Track scroll for potential future enhancement (shadow on scroll)
    window.addEventListener('scroll', this.onScroll.bind(this), { passive: true });
  }

  onScroll(): void {
    this.scrolled.set(window.scrollY > 10);
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update(v => !v);
    if (this.mobileMenuOpen()) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
    document.body.style.overflow = '';
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.mobileMenuOpen()) {
      this.closeMobileMenu();
    }
    this.searchModal.close();
  }

  @HostListener('window:resize')
  onResize(): void {
    if (window.innerWidth > 768 && this.mobileMenuOpen()) {
      this.closeMobileMenu();
    }
  }
}