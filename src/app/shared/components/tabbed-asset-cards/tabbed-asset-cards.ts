import { Component, signal, computed, HostListener, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TABS_CONFIG, getAssetsForTab, AssetCardData, AssetClass } from '../../../core/data/asset-card-data';

@Component({
  selector: 'app-tabbed-asset-cards',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="tabbed-asset-cards" aria-labelledby="asset-tabs-heading">
      <!-- Tab List -->
      <div class="tabs-container" role="tablist" aria-label="Asset categories">
        @for (tab of tabsConfig; track tab.key) {
          <button
            role="tab"
            [id]="'tab-' + tab.key"
            [attr.aria-selected]="activeTab() === tab.key"
            [attr.aria-controls]="'panel-' + tab.key"
            [class.active]="activeTab() === tab.key"
            (click)="setActiveTab(tab.key)"
            (keydown)="onTabKeydown($event, tab.key)"
            class="tab-button"
            type="button"
          >
            {{ tab.label }}
          </button>
        }
        <!-- Active tab indicator -->
        <div class="tab-indicator" [style.transform]="'translateX(' + indicatorPosition() + 'px)'" [style.width.px]="indicatorWidth()" aria-hidden="true"></div>
      </div>

      <!-- Tab Panels -->
      @for (tab of tabsConfig; track tab.key) {
        <div
          role="tabpanel"
          [id]="'panel-' + tab.key"
          [attr.aria-labelledby]="'tab-' + tab.key"
          [hidden]="activeTab() !== tab.key"
          class="tab-panel"
        >
          <div class="assets-grid">
            @for (asset of getAssetsForTab(tab.key); track asset.symbol) {
              <article class="asset-card" [routerLink]="'/markets/' + asset.symbol">
                <div class="asset-header">
                  <div class="asset-symbol">{{ asset.symbol }}</div>
                  <span class="asset-class-badge" [attr.data-class]="asset.assetClass">{{ getAssetClassLabel(asset.assetClass) }}</span>
                </div>
                <div class="asset-name">{{ asset.name }}</div>
                <div class="asset-price-row">
                  <div class="asset-price">{{ formatPrice(asset.price) }}</div>
                  <div class="asset-change" [class.positive]="asset.change24h >= 0" [class.negative]="asset.change24h < 0">
                    <span class="change-sign" aria-hidden="true">{{ asset.change24h >= 0 ? '+' : '' }}</span>
                    <span>{{ asset.change24h.toFixed(2) }}%</span>
                    <svg class="change-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                      @if (asset.change24h >= 0) {
                        <path d="M18 15l-6-6-6 6"></path>
                      } @else {
                        <path d="M6 9l6 6 6-6"></path>
                      }
                    </svg>
                  </div>
                </div>
                @if (asset.sparkline && asset.sparkline.length > 1) {
                  <div class="asset-sparkline" aria-hidden="true">
                    <svg viewBox="0 0 100 30" preserveAspectRatio="none">
                      <path
                        [attr.d]="getSparklinePath(asset.sparkline)"
                        [attr.stroke]="asset.change24h >= 0 ? 'var(--success-color, #10b981)' : 'var(--error-color, #ef4444)'"
                        fill="none"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </div>
                }
              </article>
            }
          </div>
        </div>
      }
    </section>
  `,
  styles: [`
    .tabbed-asset-cards {
      width: 100%;
    }

    /* Tabs Container */
    .tabs-container {
      display: flex;
      align-items: center;
      gap: 0.25rem;
      padding: 0.25rem;
      background: var(--surface-hover, #f3f4f6);
      border-radius: 0.75rem;
      margin-bottom: 1.5rem;
      position: relative;
      overflow: visible;
    }

    .tab-button {
      position: relative;
      z-index: 1;
      padding: 0.625rem 1.25rem;
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--text-secondary, #6b7280);
      background: transparent;
      border: none;
      border-radius: 0.5rem;
      cursor: pointer;
      transition: color 0.15s ease;
      white-space: nowrap;
    }

    .tab-button:hover {
      color: var(--text-primary, #111827);
    }

    .tab-button:focus-visible {
      outline: 2px solid var(--primary-color, #3b82f6);
      outline-offset: 2px;
    }

    .tab-button.active {
      color: var(--primary-color, #3b82f6);
    }

    .tab-indicator {
      position: absolute;
      bottom: 0.25rem;
      height: calc(100% - 0.5rem);
      background: var(--surface-color, #fff);
      border-radius: 0.5rem;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
      transition: transform 0.2s ease, width 0.2s ease;
      z-index: 0;
      pointer-events: none;
    }

    /* Tab Panels */
    .tab-panel {
      animation: fadeIn 0.2s ease-out;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(4px); }
      to { opacity: 1; transform: translateY(0); }
    }

    /* Assets Grid */
    .assets-grid {
      display: grid;
      grid-template-columns: repeat(1, 1fr);
      gap: 1rem;
    }

    @media (min-width: 640px) {
      .assets-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (min-width: 1024px) {
      .assets-grid {
        grid-template-columns: repeat(4, 1fr);
      }
    }

    /* Asset Card */
    .asset-card {
      display: flex;
      flex-direction: column;
      padding: 1.25rem;
      background: var(--surface-color, #fff);
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 0.75rem;
      text-decoration: none;
      color: inherit;
      transition: all 0.2s ease;
    }

    .asset-card:hover {
      border-color: var(--primary-color, #3b82f6);
      box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1);
      transform: translateY(-2px);
    }

    .asset-card:focus-visible {
      outline: 2px solid var(--primary-color, #3b82f6);
      outline-offset: 2px;
    }

    .asset-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 0.5rem;
    }

    .asset-symbol {
      font-size: 1rem;
      font-weight: 700;
      color: var(--text-primary, #111827);
      letter-spacing: 0.02em;
    }

    .asset-class-badge {
      font-size: 0.625rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      padding: 0.125rem 0.5rem;
      border-radius: 9999px;
      background: var(--surface-hover, #f3f4f6);
      color: var(--text-secondary, #6b7280);
    }

    .asset-class-badge[data-class="stock"] {
      background: color-mix(in srgb, var(--primary-color, #3b82f6) 10%, transparent);
      color: var(--primary-color, #3b82f6);
    }

    .asset-class-badge[data-class="commodity"] {
      background: color-mix(in srgb, var(--warning-color, #f59e0b) 10%, transparent);
      color: var(--warning-color, #f59e0b);
    }

    .asset-class-badge[data-class="crypto"] {
      background: color-mix(in srgb, var(--accent-color, #8b5cf6) 10%, transparent);
      color: var(--accent-color, #8b5cf6);
    }

    .asset-class-badge[data-class="forex"] {
      background: color-mix(in srgb, var(--success-color, #10b981) 10%, transparent);
      color: var(--success-color, #10b981);
    }

    .asset-name {
      font-size: 0.8125rem;
      color: var(--text-secondary, #6b7280);
      margin-bottom: 0.75rem;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .asset-price-row {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      margin-bottom: 0.5rem;
    }

    .asset-price {
      font-size: 1.375rem;
      font-weight: 700;
      color: var(--text-primary, #111827);
      line-height: 1.2;
    }

    .asset-change {
      display: inline-flex;
      align-items: center;
      gap: 0.25rem;
      font-size: 0.8125rem;
      font-weight: 600;
      padding: 0.25rem 0.5rem;
      border-radius: 0.375rem;
    }

    .asset-change.positive {
      background: color-mix(in srgb, var(--success-color, #10b981) 10%, transparent);
      color: var(--success-color, #10b981);
    }

    .asset-change.negative {
      background: color-mix(in srgb, var(--error-color, #ef4444) 10%, transparent);
      color: var(--error-color, #ef4444);
    }

    .change-icon {
      width: 14px;
      height: 14px;
      flex-shrink: 0;
    }

    .asset-sparkline {
      height: 32px;
      width: 100%;
    }

    .asset-sparkline svg {
      width: 100%;
      height: 100%;
    }

    /* Dark Mode */
    @media (prefers-color-scheme: dark) {
      .tabs-container {
        background: var(--surface-hover, #374151);
      }

      .tab-indicator {
        background: var(--surface-color, #1f2937);
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
      }

      .asset-card {
        background: var(--surface-color, #1f2937);
        border-color: var(--border-color, #374151);
      }

      .asset-card:hover {
        border-color: var(--primary-color, #60a5fa);
        box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.3), 0 8px 10px -6px rgba(0, 0, 0, 0.2);
      }

      .asset-class-badge {
        background: var(--surface-hover, #374151);
        color: var(--text-secondary, #9ca3af);
      }

      .asset-class-badge[data-class="stock"] {
        background: color-mix(in srgb, var(--primary-color, #60a5fa) 15%, transparent);
        color: var(--primary-color, #60a5fa);
      }

      .asset-class-badge[data-class="commodity"] {
        background: color-mix(in srgb, var(--warning-color, #fbbf24) 15%, transparent);
        color: var(--warning-color, #fbbf24);
      }

      .asset-class-badge[data-class="crypto"] {
        background: color-mix(in srgb, var(--accent-color, #a78bfa) 15%, transparent);
        color: var(--accent-color, #a78bfa);
      }

      .asset-class-badge[data-class="forex"] {
        background: color-mix(in srgb, var(--success-color, #34d399) 15%, transparent);
        color: var(--success-color, #34d399);
      }
    }

    /* Reduced Motion */
    @media (prefers-reduced-motion: reduce) {
      .tab-indicator,
      .asset-card,
      .tab-panel {
        transition: none;
        animation: none;
      }
    }
  `]
})
export class TabbedAssetCardsComponent {
  protected readonly tabsConfig = TABS_CONFIG;
  protected readonly activeTab = signal<'popular' | 'stocks' | 'commodities'>('popular');

  protected readonly indicatorPosition = computed(() => {
    const tabButtons = document.querySelectorAll('.tab-button');
    const activeButton = document.querySelector('.tab-button.active');
    if (!activeButton || tabButtons.length === 0) return 0;
    const index = Array.from(tabButtons).indexOf(activeButton as HTMLElement);
    const buttonWidth = (activeButton as HTMLElement).offsetWidth;
    const gap = 4; // 0.25rem = 4px
    return index * (buttonWidth + gap) + 4; // 4px = 0.25rem padding
  });

  protected readonly indicatorWidth = computed(() => {
    const activeButton = document.querySelector('.tab-button.active');
    return activeButton ? (activeButton as HTMLElement).offsetWidth : 0;
  });

  setActiveTab(tab: 'popular' | 'stocks' | 'commodities'): void {
    this.activeTab.set(tab);
  }

  onTabKeydown(event: KeyboardEvent, tabKey: 'popular' | 'stocks' | 'commodities'): void {
    const tabs = this.tabsConfig.map(t => t.key);
    const currentIndex = tabs.indexOf(this.activeTab());
    let newIndex = currentIndex;

    switch (event.key) {
      case 'ArrowRight':
        event.preventDefault();
        newIndex = (currentIndex + 1) % tabs.length;
        break;
      case 'ArrowLeft':
        event.preventDefault();
        newIndex = (currentIndex - 1 + tabs.length) % tabs.length;
        break;
      case 'Home':
        event.preventDefault();
        newIndex = 0;
        break;
      case 'End':
        event.preventDefault();
        newIndex = tabs.length - 1;
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        this.setActiveTab(tabKey);
        return;
      default:
        return;
    }

    this.setActiveTab(tabs[newIndex]);
    // Focus the new tab button
    const newTabButton = document.getElementById(`tab-${tabs[newIndex]}`);
    newTabButton?.focus();
  }

  protected readonly getAssetsForTab = getAssetsForTab;

  getAssetClassLabel(assetClass: AssetClass): string {
    const labels: Record<AssetClass, string> = {
      stock: 'Stock',
      commodity: 'Commodity',
      crypto: 'Crypto',
      forex: 'Forex'
    };
    return labels[assetClass];
  }

  formatPrice(price: number): string {
    if (price >= 1000) {
      return price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
    if (price >= 1) {
      return price.toFixed(2);
    }
    return price.toFixed(4);
  }

  getSparklinePath(data: number[]): string {
    if (data.length < 2) return '';

    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1; // Avoid division by zero
    const width = 100;
    const height = 30;
    const padding = 2;

    return data
      .map((value, index) => {
        const x = padding + (index / (data.length - 1)) * (width - 2 * padding);
        const y = height - padding - ((value - min) / range) * (height - 2 * padding);
        return `${index === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`;
      })
      .join(' ');
  }
}