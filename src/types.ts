export interface MarketPrice {
  id: string;
  commodity: string;
  price: number;
  currency: string;
  unit: string;
  market: string;
  location: string;
  date: string;
  change: number;
  changePercent: number;
  category: 'grains' | 'livestock' | 'produce' | 'fuel' | 'currency' | 'minerals';
}

export interface ExchangeRate {
  pair: string;
  rate: number;
  change: number;
  changePercent: number;
  date: string;
  source: string;
}
