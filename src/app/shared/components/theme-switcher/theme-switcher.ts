import { Component, inject, signal, computed, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService, ThemeMode } from '../../../core/theme/theme.service';

@Component({
  selector: 'app-theme-switcher',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="theme-switcher" [class.open]="isOpen()">
      <button
        type="button"
        class="theme-trigger"
        [attr.aria-expanded]="isOpen()"
        [attr.aria-haspopup]="'listbox'"
        [attr.aria-label]="'Theme: ' + currentLabel()"
        (click)="toggleOpen()"
        [title]="'Current: ' + currentLabel() + ' (click to change)'"
      >
        <span class="theme-icon" [attr.aria-hidden]="true">{{ currentIcon() }}</span>
      </button>

      @if (isOpen()) {
        <div class="theme-backdrop" (click)="close()"></div>
        <ul class="theme-options" role="listbox" [attr.aria-activedescendant]="focusedOption()">
          @for (mode of modes; track mode.value) {
            <li
              role="option"
              [id]="'theme-option-' + mode.value"
              [class.selected]="mode.value === themeService.mode()"
              [class.focused]="focusedOption() === 'theme-option-' + mode.value"
              (click)="selectMode(mode.value)"
              (keydown.enter)="selectMode(mode.value)"
              (keydown.space)="selectMode(mode.value)"
              (keydown.arrowDown)="focusNext($event)"
              (keydown.arrowUp)="focusPrev($event)"
              (keydown.escape)="close()"
              (keydown.tab)="close()"
              tabindex="0"
            >
              <span class="theme-option-icon" [attr.aria-hidden]="true">{{ mode.icon }}</span>
              <span class="theme-option-label">{{ mode.label }}</span>
              @if (mode.value === themeService.mode()) {
                <span class="theme-option-check" [attr.aria-hidden]="true">✓</span>
              }
            </li>
          }
        </ul>
      }
    </div>
  `,
  styles: [`
    .theme-switcher {
      position: relative;
      display: inline-block;
    }

    .theme-trigger {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 0.75rem;
      background: var(--surface-color, #fff);
      color: var(--text-secondary, #6b7280);
      cursor: pointer;
      transition: all 0.15s ease;
    }

    .theme-trigger:hover {
      border-color: var(--primary-color, #3b82f6);
      background: var(--surface-hover, #f3f4f6);
      color: var(--text-primary, #111827);
    }

    .theme-trigger:focus-visible {
      outline: 2px solid var(--primary-color, #3b82f6);
      outline-offset: 2px;
    }

    .theme-icon {
      font-size: 1.25rem;
      line-height: 1;
    }

    .theme-backdrop {
      position: fixed;
      inset: 0;
      z-index: 100;
    }

    .theme-options {
      position: absolute;
      top: calc(100% + 0.5rem);
      right: 0;
      min-width: 160px;
      background: var(--surface-color, #fff);
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 0.75rem;
      box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1);
      list-style: none;
      margin: 0;
      padding: 0.5rem;
      z-index: 101;
    }

    .theme-options li {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.625rem 0.875rem;
      border-radius: 0.5rem;
      cursor: pointer;
      transition: background 0.15s ease;
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--text-primary, #111827);
    }

    .theme-options li:hover,
    .theme-options li.focused {
      background: var(--surface-hover, #f3f4f6);
    }

    .theme-options li.selected {
      background: var(--primary-light, #dbeafe);
      color: var(--primary-dark, #1d4ed8);
    }

    .theme-options li:focus {
      outline: 2px solid var(--primary-color, #3b82f6);
      outline-offset: -2px;
    }

    .theme-option-icon {
      font-size: 1.125rem;
      flex-shrink: 0;
    }

    .theme-option-label {
      flex: 1;
      text-align: left;
    }

    .theme-option-check {
      color: var(--primary-color, #3b82f6);
      font-weight: bold;
    }

    @media (prefers-color-scheme: dark) {
      .theme-trigger {
        background: var(--surface-color, #1f2937);
        border-color: var(--border-color, #374151);
      }

      .theme-trigger:hover {
        background: var(--surface-hover, #374151);
      }

      .theme-options {
        background: var(--surface-color, #1f2937);
        border-color: var(--border-color, #374151);
      }

      .theme-options li:hover,
      .theme-options li.focused {
        background: var(--surface-hover, #374151);
      }

      .theme-options li.selected {
        background: var(--primary-light, #1e3a5f);
        color: var(--primary-light, #93c5fd);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .theme-trigger,
      .theme-options li {
        transition: none;
      }
    }
  `]
})
export class ThemeSwitcherComponent {
  readonly themeService = inject(ThemeService);
  readonly isOpen = signal(false);
  readonly focusedOption = signal<string | null>(null);

  readonly modes = [
    { value: 'light' as ThemeMode, label: 'Light', icon: '☀️' },
    { value: 'dark' as ThemeMode, label: 'Dark', icon: '🌙' },
    { value: 'system' as ThemeMode, label: 'System', icon: '💻' },
  ] as const;

  readonly currentLabel = computed(() => {
    const mode = this.themeService.mode();
    return this.modes.find(m => m.value === mode)?.label ?? 'System';
  });

  readonly currentIcon = computed(() => {
    const mode = this.themeService.resolvedTheme();
    return mode === 'dark' ? '🌙' : '☀️';
  });

  toggleOpen(): void {
    this.isOpen.update(v => !v);
    if (this.isOpen()) {
      this.focusedOption.set(`theme-option-${this.themeService.mode()}`);
    } else {
      this.focusedOption.set(null);
    }
  }

  close(): void {
    this.isOpen.set(false);
    this.focusedOption.set(null);
  }

  selectMode(mode: ThemeMode): void {
    this.themeService.setMode(mode);
    this.close();
  }

  focusNext(event: Event): void {
    const keyboardEvent = event as KeyboardEvent;
    keyboardEvent.preventDefault();
    const options = this.modes.map(m => `theme-option-${m.value}`);
    const currentIndex = options.indexOf(this.focusedOption() ?? '');
    const nextIndex = (currentIndex + 1) % options.length;
    this.focusedOption.set(options[nextIndex]);
  }

  focusPrev(event: Event): void {
    const keyboardEvent = event as KeyboardEvent;
    keyboardEvent.preventDefault();
    const options = this.modes.map(m => `theme-option-${m.value}`);
    const currentIndex = options.indexOf(this.focusedOption() ?? '');
    const prevIndex = (currentIndex - 1 + options.length) % options.length;
    this.focusedOption.set(options[prevIndex]);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (!target.closest('.theme-switcher')) {
      this.close();
    }
  }
}