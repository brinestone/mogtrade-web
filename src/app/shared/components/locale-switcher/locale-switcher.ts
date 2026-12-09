import { Component, inject, signal, computed, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LocaleService, LocaleInfo } from '../../../core/i18n/locale.service';

@Component({
  selector: 'app-locale-switcher',
  imports: [CommonModule],
  template: `
    <div class="locale-switcher" [class.open]="isOpen()">
      <button
        type="button"
        class="locale-trigger"
        [attr.aria-expanded]="isOpen()"
        [attr.aria-haspopup]="'listbox'"
        [attr.aria-label]="'Change language (' + currentLocale().nativeLabel + ')'"
        (click)="toggleOpen()"
      >
        <span class="locale-flag" [attr.aria-hidden]="true">{{ currentLocaleFlag() }}</span>
        <span class="locale-code">{{ currentLocale().code }}</span>
        <span class="locale-chevron" [attr.aria-hidden]="true">▼</span>
      </button>
      
      @if (isOpen()) {
        <div class="locale-backdrop" (click)="close()"></div>
        <ul class="locale-options" role="listbox" [attr.aria-activedescendant]="focusedOption()">
          @for (locale of availableLocales; track locale.code) {
            <li
              role="option"
              [id]="'locale-option-' + locale.code"
              [class.selected]="locale.code === currentLocale().code"
              [class.focused]="focusedOption() === 'locale-option-' + locale.code"
              (click)="selectLocale(locale.code)"
              (keydown.enter)="selectLocale(locale.code)"
              (keydown.space)="selectLocale(locale.code)"
              (keydown.arrowDown)="focusNext($event)"
              (keydown.arrowUp)="focusPrev($event)"
              (keydown.escape)="close()"
              (keydown.tab)="close()"
              tabindex="0"
            >
              <span class="locale-flag" [attr.aria-hidden]="true">{{ getFlag(locale.code) }}</span>
              <span class="locale-native-label">{{ locale.nativeLabel }}</span>
              <span class="locale-label">({{ locale.label }})</span>
              @if (locale.code === currentLocale().code) {
                <span class="locale-check" [attr.aria-hidden]="true">✓</span>
              }
            </li>
          }
        </ul>
      }
    </div>
  `,
  styles: [`
    .locale-switcher {
      position: relative;
      display: inline-block;
    }
    
    .locale-trigger {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem 0.75rem;
      background: var(--surface-color, #fff);
      border: 1px solid var(--border-color, #ddd);
      border-radius: 0.5rem;
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--text-primary, #333);
      cursor: pointer;
      transition: all 0.2s ease;
      min-width: 120px;
      justify-content: space-between;
    }
    
    .locale-trigger:hover {
      border-color: var(--primary-color, #0066cc);
      background: var(--surface-hover, #f5f5f5);
    }
    
    .locale-trigger:focus {
      outline: 2px solid var(--primary-color, #0066cc);
      outline-offset: 2px;
    }
    
    .locale-flag {
      font-size: 1.125rem;
    }
    
    .locale-code {
      text-transform: uppercase;
      font-size: 0.75rem;
      font-weight: 600;
      color: var(--text-secondary, #666);
    }
    
    .locale-chevron {
      font-size: 0.625rem;
      color: var(--text-secondary, #666);
      transition: transform 0.2s ease;
    }
    
    .locale-switcher.open .locale-chevron {
      transform: rotate(180deg);
    }
    
    .locale-backdrop {
      position: fixed;
      inset: 0;
      z-index: 100;
    }
    
    .locale-options {
      position: absolute;
      top: calc(100% + 0.5rem);
      right: 0;
      min-width: 200px;
      background: var(--surface-color, #fff);
      border: 1px solid var(--border-color, #ddd);
      border-radius: 0.5rem;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      list-style: none;
      margin: 0;
      padding: 0.5rem;
      z-index: 101;
      max-height: 300px;
      overflow-y: auto;
    }
    
    .locale-options li {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.625rem 0.75rem;
      border-radius: 0.375rem;
      cursor: pointer;
      transition: background 0.15s ease;
      font-size: 0.875rem;
    }
    
    .locale-options li:hover,
    .locale-options li.focused {
      background: var(--surface-hover, #f5f5f5);
    }
    
    .locale-options li.selected {
      background: var(--primary-light, #e8f0fe);
      font-weight: 500;
    }
    
    .locale-options li:focus {
      outline: 2px solid var(--primary-color, #0066cc);
      outline-offset: -2px;
    }
    
    .locale-native-label {
      flex: 1;
      text-align: left;
    }
    
    .locale-label {
      font-size: 0.75rem;
      color: var(--text-secondary, #666);
    }
    
    .locale-check {
      color: var(--primary-color, #0066cc);
      font-weight: bold;
    }
    
    @media (prefers-reduced-motion: reduce) {
      .locale-trigger,
      .locale-chevron,
      .locale-options li {
        transition: none;
      }
    }
  `]
})
export class LocaleSwitcherComponent {
  private readonly localeService = inject(LocaleService);
  
  readonly currentLocale = this.localeService.currentLocaleInfo;
  readonly availableLocales = this.localeService.availableLocales;
  readonly isOpen = signal(false);
  readonly focusedOption = signal<string | null>(null);
  
  readonly currentLocaleFlag = computed(() => this.getFlag(this.currentLocale().code));
  
  private readonly flagMap: Record<string, string> = {
    'en-US': '🇺🇸',
    'es': '🇪🇸',
    'fr': '🇫🇷',
  };
  
  getFlag(code: string): string {
    return this.flagMap[code] ?? '🌐';
  }
  
  toggleOpen(): void {
    this.isOpen.update(v => !v);
    if (this.isOpen()) {
      this.focusedOption.set(`locale-option-${this.currentLocale().code}`);
    } else {
      this.focusedOption.set(null);
    }
  }
  
  close(): void {
    this.isOpen.set(false);
    this.focusedOption.set(null);
  }
  
  selectLocale(locale: 'en-US' | 'es' | 'fr'): void {
    this.localeService.setLocale(locale);
    this.close();
  }
  
  focusNext(event: Event): void {
    const keyboardEvent = event as KeyboardEvent;
    keyboardEvent.preventDefault();
    const options = this.availableLocales.map(l => `locale-option-${l.code}`);
    const currentIndex = options.indexOf(this.focusedOption() ?? '');
    const nextIndex = (currentIndex + 1) % options.length;
    this.focusedOption.set(options[nextIndex]);
  }
  
  focusPrev(event: Event): void {
    const keyboardEvent = event as KeyboardEvent;
    keyboardEvent.preventDefault();
    const options = this.availableLocales.map(l => `locale-option-${l.code}`);
    const currentIndex = options.indexOf(this.focusedOption() ?? '');
    const prevIndex = (currentIndex - 1 + options.length) % options.length;
    this.focusedOption.set(options[prevIndex]);
  }
  
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (!target.closest('.locale-switcher')) {
      this.close();
    }
  }
}