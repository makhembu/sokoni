import { MarketPrice, ExchangeRate } from './types.js';

export const commodityPrices: MarketPrice[] = [
  { id: 'maize-ke-1', commodity: 'Maize (white)', price: 4500, currency: 'KES', unit: '90kg bag', market: 'Nairobi Grain Market', location: 'Kenya', date: '2026-05-08', change: 120, changePercent: 2.7, category: 'grains' },
  { id: 'maize-ke-2', commodity: 'Maize (white)', price: 4200, currency: 'KES', unit: '90kg bag', market: 'Eldoret Market', location: 'Kenya', date: '2026-05-08', change: -50, changePercent: -1.2, category: 'grains' },
  { id: 'maize-ug-1', commodity: 'Maize (white)', price: 280000, currency: 'UGX', unit: '100kg bag', market: 'Owino Market', location: 'Uganda', date: '2026-05-07', change: 5000, changePercent: 1.8, category: 'grains' },
  { id: 'wheat-ke-1', commodity: 'Wheat', price: 5800, currency: 'KES', unit: '90kg bag', market: 'Nairobi Grain Market', location: 'Kenya', date: '2026-05-08', change: 200, changePercent: 3.6, category: 'grains' },
  { id: 'rice-ke-1', commodity: 'Rice (Pishori)', price: 280, currency: 'KES', unit: '1kg', market: 'Muthurwa Market', location: 'Kenya', date: '2026-05-08', change: 5, changePercent: 1.8, category: 'grains' },
  { id: 'rice-tz-1', commodity: 'Rice (Supremo)', price: 3500, currency: 'TZS', unit: '1kg', market: 'Kariakoo Market', location: 'Tanzania', date: '2026-05-07', change: 100, changePercent: 2.9, category: 'grains' },
  { id: 'beans-ke-1', commodity: 'Beans (Rosecoco)', price: 250, currency: 'KES', unit: '1kg', market: 'Gikomba Market', location: 'Kenya', date: '2026-05-08', change: 10, changePercent: 4.2, category: 'grains' },
  { id: 'beef-ke-1', commodity: 'Beef', price: 650, currency: 'KES', unit: '1kg', market: 'City Market', location: 'Kenya', date: '2026-05-08', change: 20, changePercent: 3.2, category: 'livestock' },
  { id: 'goat-ke-1', commodity: 'Goat (live)', price: 12000, currency: 'KES', unit: 'per head', market: 'Kajiado Market', location: 'Kenya', date: '2026-05-08', change: -500, changePercent: -4.0, category: 'livestock' },
  { id: 'chicken-ke-1', commodity: 'Chicken (indigenous)', price: 800, currency: 'KES', unit: 'per bird', market: 'Kawangware Market', location: 'Kenya', date: '2026-05-08', change: 0, changePercent: 0, category: 'livestock' },
  { id: 'milk-ke-1', commodity: 'Milk (fresh)', price: 65, currency: 'KES', unit: '1 litre', market: 'Brookside Dairy', location: 'Kenya', date: '2026-05-08', change: 5, changePercent: 8.3, category: 'livestock' },
  { id: 'tomato-ke-1', commodity: 'Tomatoes', price: 120, currency: 'KES', unit: '1kg', market: 'Kongowea Market', location: 'Kenya', date: '2026-05-08', change: -30, changePercent: -20.0, category: 'produce' },
  { id: 'onion-ke-1', commodity: 'Onions (red)', price: 150, currency: 'KES', unit: '1kg', market: 'Wakulima Market', location: 'Kenya', date: '2026-05-08', change: 15, changePercent: 11.1, category: 'produce' },
  { id: 'potato-ke-1', commodity: 'Potatoes (Irish)', price: 90, currency: 'KES', unit: '1kg', market: 'Mwea Market', location: 'Kenya', date: '2026-05-08', change: -5, changePercent: -5.3, category: 'produce' },
  { id: 'cassava-ng-1', commodity: 'Cassava (fresh)', price: 1200, currency: 'NGN', unit: '1kg', market: 'Mile 12 Market', location: 'Nigeria', date: '2026-05-07', change: 50, changePercent: 4.3, category: 'produce' },
  { id: 'petrol-ke-1', commodity: 'Petrol (super)', price: 195, currency: 'KES', unit: '1 litre', market: 'NERP', location: 'Kenya', date: '2026-05-08', change: 5, changePercent: 2.6, category: 'fuel' },
  { id: 'diesel-ke-1', commodity: 'Diesel', price: 180, currency: 'KES', unit: '1 litre', market: 'NERP', location: 'Kenya', date: '2026-05-08', change: 3, changePercent: 1.7, category: 'fuel' },
  { id: 'gold-ke-1', commodity: 'Gold', price: 7800, currency: 'KES', unit: '1 gram', market: 'Nairobi Gold Exchange', location: 'Kenya', date: '2026-05-08', change: 120, changePercent: 1.6, category: 'minerals' },
];

export const exchangeRates: ExchangeRate[] = [
  { pair: 'USD/KES', rate: 129.50, change: -0.30, changePercent: -0.23, date: '2026-05-08', source: 'Central Bank of Kenya' },
  { pair: 'USD/UGX', rate: 3680.00, change: 10.00, changePercent: 0.27, date: '2026-05-08', source: 'Bank of Uganda' },
  { pair: 'USD/TZS', rate: 2520.00, change: -5.00, changePercent: -0.20, date: '2026-05-07', source: 'Bank of Tanzania' },
  { pair: 'USD/NGN', rate: 1485.50, change: 15.20, changePercent: 1.03, date: '2026-05-08', source: 'Central Bank of Nigeria' },
  { pair: 'USD/GHS', rate: 14.80, change: 0.05, changePercent: 0.34, date: '2026-05-08', source: 'Bank of Ghana' },
  { pair: 'USD/ZAR', rate: 18.65, change: -0.10, changePercent: -0.53, date: '2026-05-08', source: 'South African Reserve Bank' },
  { pair: 'USD/ETB', rate: 127.00, change: 0.00, changePercent: 0.00, date: '2026-05-08', source: 'National Bank of Ethiopia' },
  { pair: 'EUR/KES', rate: 139.80, change: 0.50, changePercent: 0.36, date: '2026-05-08', source: 'Central Bank of Kenya' },
  { pair: 'GBP/KES', rate: 162.50, change: 0.80, changePercent: 0.49, date: '2026-05-08', source: 'Central Bank of Kenya' },
];
