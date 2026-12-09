import { POPULAR_ASSETS, STOCKS_ASSETS, COMMODITIES_ASSETS } from './mock-assets';

export type AssetClass = 'stock' | 'commodity' | 'crypto' | 'forex';

export interface AssetCardData {
  symbol: string;
  name: string;
  price: number;
  change24h: number; // percentage
  assetClass: AssetClass;
  sparkline?: number[]; // optional
}

export interface TabConfig {
  key: 'popular' | 'stocks' | 'commodities';
  label: string;
  i18nKey: string;
}

export const TABS_CONFIG: TabConfig[] = [
  { key: 'popular', label: 'Popular', i18nKey: 'hero.tabs.popular' },
  { key: 'stocks', label: 'Stocks', i18nKey: 'hero.tabs.stocks' },
  { key: 'commodities', label: 'Commodities', i18nKey: 'hero.tabs.commodities' }
] as const;

export function getAssetsForTab(tab: 'popular' | 'stocks' | 'commodities'): AssetCardData[] {
  switch (tab) {
    case 'popular':
      return POPULAR_ASSETS;
    case 'stocks':
      return STOCKS_ASSETS;
    case 'commodities':
      return COMMODITIES_ASSETS;
    default:
      return POPULAR_ASSETS;
  }
}