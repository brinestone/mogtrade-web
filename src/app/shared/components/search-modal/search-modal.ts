import { Component, inject, signal, effect, HostListener, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-search-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (isOpen()) {
      <div
        class="search-modal-overlay"
        (click)="close()"
        @fadeIn
        role="dialog"
        aria-modal="true"
        aria-labelledby="search-modal-title"
      >
        <div class="search-modal-container" (click)="$event.stopPropagation()">
          <header class="search-modal-header">
            <h2 id="search-modal-title" class="search-modal-title">Search</h2>
            <button
              type="button"
              class="search-modal-close"
              (click)="close()"
              aria-label="Close search modal"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </header>
          <div class="search-modal-body">
            <label for="search-input" class="sr-only">Search query</label>
            <div class="search-input-wrapper">
              <svg class="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <input
                type="search"
                id="search-input"
                class="search-input"
                placeholder="Search..."
                [value]="query()"
                (input)="onInput($event)"
                (keydown.enter)="onSearch()"
                (keydown.escape)="close()"
                autocomplete="off"
                aria-label="Search"
              />
              @if (query()) {
                <button
                  type="button"
                  class="search-clear"
                  (click)="clearQuery()"
                  aria-label="Clear search"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              }
            </div>
          </div>
          <footer class="search-modal-footer">
            <div class="search-shortcuts">
              <kbd>⌘</kbd><kbd>K</kbd> to focus
            </div>
          </footer>
        </div>
      </div>
    }
  `,
  styles: [`
    .search-modal-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.5);
      backdrop-filter: blur(4px);
      display: flex;
      align-items: flex-start;
      justify-content: center;
      padding-top: 10vh;
      z-index: 1100;
      animation: fadeIn 0.2s ease-out;
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    .search-modal-container {
      width: 100%;
      max-width: 640px;
      background: var(--surface-color, #fff);
      border-radius: 1rem;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
      border: 1px solid var(--border-color, #e5e7eb);
      overflow: hidden;
      animation: slideDown 0.2s ease-out;
    }

    @keyframes slideDown {
      from {
        opacity: 0;
        transform: translateY(-20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .search-modal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 1rem 1.5rem;
      border-bottom: 1px solid var(--border-color, #e5e7eb);
    }

    .search-modal-title {
      font-size: 1.125rem;
      font-weight: 600;
      color: var(--text-primary, #111827);
      margin: 0;
    }

    .search-modal-close {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      border: none;
      background: transparent;
      border-radius: 0.5rem;
      color: var(--text-secondary, #6b7280);
      cursor: pointer;
      transition: all 0.15s ease;
    }

    .search-modal-close:hover {
      background: var(--surface-hover, #f3f4f6);
      color: var(--text-primary, #111827);
    }

    .search-modal-close:focus-visible {
      outline: 2px solid var(--primary-color, #3b82f6);
      outline-offset: 2px;
    }

    .search-modal-body {
      padding: 1.5rem;
    }

    .search-input-wrapper {
      position: relative;
      display: flex;
      align-items: center;
    }

    .search-icon {
      position: absolute;
      left: 1rem;
      color: var(--text-muted, #9ca3af);
      pointer-events: none;
      flex-shrink: 0;
    }

    .search-input {
      width: 100%;
      padding: 0.875rem 1rem 0.875rem 3rem;
      font-size: 1rem;
      font-family: inherit;
      color: var(--text-primary, #111827);
      background: var(--surface-color, #fff);
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 0.75rem;
      outline: none;
      transition: all 0.15s ease;
    }

    .search-input::placeholder {
      color: var(--text-muted, #9ca3af);
    }

    .search-input:hover {
      border-color: var(--primary-color, #3b82f6);
    }

    .search-input:focus {
      border-color: var(--primary-color, #3b82f6);
      box-shadow: 0 0 0 3px var(--primary-light, #dbeafe);
    }

    .search-clear {
      position: absolute;
      right: 0.75rem;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      border: none;
      background: transparent;
      border-radius: 0.5rem;
      color: var(--text-muted, #9ca3af);
      cursor: pointer;
      transition: all 0.15s ease;
    }

    .search-clear:hover {
      background: var(--surface-hover, #f3f4f6);
      color: var(--text-secondary, #6b7280);
    }

    .search-modal-footer {
      padding: 0.75rem 1.5rem 1rem;
      border-top: 1px solid var(--border-color, #e5e7eb);
    }

    .search-shortcuts {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.75rem;
      color: var(--text-muted, #9ca3af);
    }

    .search-shortcuts kbd {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 28px;
      height: 24px;
      padding: 0 0.5rem;
      font-family: inherit;
      font-size: 0.6875rem;
      font-weight: 600;
      color: var(--text-secondary, #6b7280);
      background: var(--surface-hover, #f3f4f6);
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 0.375rem;
      box-shadow: 0 1px 0 var(--border-color, #e5e7eb);
    }

    @media (prefers-color-scheme: dark) {
      .search-modal-container {
        background: var(--surface-color, #1f2937);
        border-color: var(--border-color, #374151);
      }

      .search-input {
        background: var(--surface-color, #1f2937);
        border-color: var(--border-color, #374151);
      }

      .search-input:hover {
        border-color: var(--primary-color, #60a5fa);
      }

      .search-input:focus {
        border-color: var(--primary-color, #60a5fa);
        box-shadow: 0 0 0 3px var(--primary-light, #1e3a5f);
      }

      .search-shortcuts kbd {
        background: var(--surface-hover, #374151);
        border-color: var(--border-color, #4b5563);
        box-shadow: 0 1px 0 var(--border-color, #4b5563);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .search-modal-overlay,
      .search-modal-container {
        animation: none;
      }
    }
  `]
})
export class SearchModalComponent implements OnDestroy {
  isOpen = signal(false);
  query = signal('');

  private previousActiveElement: HTMLElement | null = null;

  open(): void {
    this.previousActiveElement = document.activeElement as HTMLElement;
    this.isOpen.set(true);
    this.query.set('');
    // Focus the input after modal opens
    setTimeout(() => {
      const input = document.getElementById('search-input') as HTMLInputElement;
      input?.focus();
    }, 50);
  }

  close(): void {
    this.isOpen.set(false);
    this.query.set('');
    // Restore focus to trigger element
    setTimeout(() => {
      this.previousActiveElement?.focus();
    }, 0);
  }

  toggle(): void {
    if (this.isOpen()) {
      this.close();
    } else {
      this.open();
    }
  }

  onInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.query.set(target.value);
  }

  clearQuery(): void {
    this.query.set('');
    const input = document.getElementById('search-input') as HTMLInputElement;
    input?.focus();
  }

  onSearch(): void {
    // Emit search event or navigate to search results
    console.log('Search for:', this.query());
    this.close();
  }

  @HostListener('document:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (!this.isOpen()) {
      // Open with ⌘K / Ctrl+K
      if ((event.metaKey || event.ctrlKey) && event.key === 'k') {
        event.preventDefault();
        this.open();
      }
      return;
    }

    if (event.key === 'Escape') {
      event.preventDefault();
      this.close();
    }
  }

  ngOnDestroy(): void {
    // Cleanup if needed
  }
}