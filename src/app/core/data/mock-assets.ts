import { AssetCardData } from './asset-card-data';

export const POPULAR_ASSETS: AssetCardData[] = [
  {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: 189.45,
    change24h: 2.34,
    assetClass: 'stock',
    sparkline: [175, 178, 182, 179, 185, 188, 189, 187, 190, 189.45]
  },
  {
    symbol: 'TSLA',
    name: 'Tesla Inc.',
    price: 248.73,
    change24h: -1.87,
    assetClass: 'stock',
    sparkline: [260, 255, 258, 252, 249, 251, 248, 245, 247, 248.73]
  },
  {
    symbol: 'NVDA',
    name: 'NVIDIA Corp.',
    price: 875.21,
    change24h: 4.12,
    assetClass: 'stock',
    sparkline: [780, 795, 810, 825, 840, 855, 865, 870, 872, 875.21]
  },
  {
    symbol: 'BTC/USD',
    name: 'Bitcoin',
    price: 67432.50,
    change24h: 3.21,
    assetClass: 'crypto',
    sparkline: [62000, 63500, 64200, 65100, 65800, 66200, 66800, 67100, 67300, 67432.50]
  },
  {
    symbol: 'ETH/USD',
    name: 'Ethereum',
    price: 3421.80,
    change24h: -0.56,
    assetClass: 'crypto',
    sparkline: [3500, 3480, 3460, 3440, 3420, 3430, 3410, 3400, 3415, 3421.80]
  },
  {
    symbol: 'XAU/USD',
    name: 'Gold',
    price: 2342.15,
    change24h: 0.89,
    assetClass: 'commodity',
    sparkline: [2300, 2310, 2315, 2320, 2325, 2330, 2335, 2338, 2340, 2342.15]
  },
  {
    symbol: 'EUR/USD',
    name: 'Euro / US Dollar',
    price: 1.0847,
    change24h: -0.12,
    assetClass: 'forex',
    sparkline: [1.0890, 1.0875, 1.0860, 1.0855, 1.0850, 1.0845, 1.0840, 1.0845, 1.0847]
  },
  {
    symbol: 'MSFT',
    name: 'Microsoft Corp.',
    price: 415.67,
    change24h: 1.23,
    assetClass: 'stock',
    sparkline: [400, 405, 408, 410, 412, 414, 415, 416, 415.67]
  }
];

export const STOCKS_ASSETS: AssetCardData[] = [
  {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: 189.45,
    change24h: 2.34,
    assetClass: 'stock',
    sparkline: [175, 178, 182, 179, 185, 188, 189, 187, 190, 189.45]
  },
  {
    symbol: 'MSFT',
    name: 'Microsoft Corp.',
    price: 415.67,
    change24h: 1.23,
    assetClass: 'stock',
    sparkline: [400, 405, 408, 410, 412, 414, 415, 416, 415.67]
  },
  {
    symbol: 'GOOGL',
    name: 'Alphabet Inc.',
    price: 142.83,
    change24h: -0.87,
    assetClass: 'stock',
    sparkline: [145, 144, 143, 142, 141, 142, 143, 142.5, 142.83]
  },
  {
    symbol: 'AMZN',
    name: 'Amazon.com Inc.',
    price: 178.92,
    change24h: 1.56,
    assetClass: 'stock',
    sparkline: [170, 172, 174, 175, 176, 177, 178, 178.5, 178.92]
  },
  {
    symbol: 'META',
    name: 'Meta Platforms Inc.',
    price: 485.34,
    change24h: 2.78,
    assetClass: 'stock',
    sparkline: [460, 465, 470, 475, 480, 482, 484, 485, 485.34]
  },
  {
    symbol: 'NVDA',
    name: 'NVIDIA Corp.',
    price: 875.21,
    change24h: 4.12,
    assetClass: 'stock',
    sparkline: [780, 795, 810, 825, 840, 855, 865, 870, 872, 875.21]
  },
  {
    symbol: 'TSLA',
    name: 'Tesla Inc.',
    price: 248.73,
    change24h: -1.87,
    assetClass: 'stock',
    sparkline: [260, 255, 258, 252, 249, 251, 248, 245, 247, 248.73]
  },
  {
    symbol: 'JPM',
    name: 'JPMorgan Chase & Co.',
    price: 198.45,
    change24h: 0.67,
    assetClass: 'stock',
    sparkline: [195, 196, 197, 197.5, 198, 198.2, 198.4, 198.45]
  }
];

export const COMMODITIES_ASSETS: AssetCardData[] = [
  {
    symbol: 'XAU/USD',
    name: 'Gold',
    price: 2342.15,
    change24h: 0.89,
    assetClass: 'commodity',
    sparkline: [2300, 2310, 2315, 2320, 2325, 2330, 2335, 2338, 2340, 2342.15]
  },
  {
    symbol: 'XAG/USD',
    name: 'Silver',
    price: 29.87,
    change24h: -1.23,
    assetClass: 'commodity',
    sparkline: [30.50, 30.30, 30.10, 29.95, 29.80, 29.75, 29.80, 29.85, 29.87]
  },
  {
    symbol: 'WTI/USD',
    name: 'Crude Oil WTI',
    price: 78.92,
    change24h: 2.45,
    assetClass: 'commodity',
    sparkline: [75, 76, 76.5, 77, 77.5, 78, 78.5, 78.8, 78.92]
  },
  {
    symbol: 'BRENT/USD',
    name: 'Brent Crude',
    price: 82.34,
    change24h: 1.89,
    assetClass: 'commodity',
    sparkline: [79, 80, 80.5, 81, 81.5, 82, 82.2, 82.3, 82.34]
  },
  {
    symbol: 'NG/USD',
    name: 'Natural Gas',
    price: 2.87,
    change24h: -3.12,
    assetClass: 'commodity',
    sparkline: [3.10, 3.05, 3.00, 2.95, 2.90, 2.88, 2.86, 2.85, 2.87]
  },
  {
    symbol: 'COPPER/USD',
    name: 'Copper',
    price: 4.56,
    change24h: 1.34,
    assetClass: 'commodity',
    sparkline: [4.40, 4.42, 4.45, 4.48, 4.50, 4.52, 4.54, 4.55, 4.56]
  },
  {
    symbol: 'PLATINUM/USD',
    name: 'Platinum',
    price: 987.50,
    change24h: -0.78,
    assetClass: 'commodity',
    sparkline: [1000, 995, 992, 990, 988, 987, 986, 987, 987.50]
  },
  {
    symbol: 'CORN/USD',
    name: 'Corn',
    price: 456.25,
    change24h: 0.45,
    assetClass: 'commodity',
    sparkline: [450, 452, 453, 454, 455, 455.5, 456, 456.25]
  }
];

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