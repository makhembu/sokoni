import { Hono } from 'hono';
import { serve } from '@hono/node-server';
import { commodityPrices, exchangeRates } from './data.js';

const app = new Hono();

app.get('/', (c) => c.json({
  name: 'Sokoni API',
  version: '1.0.0',
  description: 'Real-time African market data',
  endpoints: {
    commodities: '/commodities',
    'commodities/:id': '/commodities/:id → single item',
    'commodities?category=grains': '/commodities?category=:category',
    'commodities?location=Kenya': '/commodities?location=:location',
    rates: '/rates',
    'rates/:pair': '/rates/:pair → single pair',
    search: '/search?q=maize',
    summary: '/summary',
  }
}));

app.get('/commodities', (c) => {
  let results = [...commodityPrices];
  const category = c.req.query('category');
  const location = c.req.query('location');
  const minPrice = c.req.query('minPrice');
  const maxPrice = c.req.query('maxPrice');

  if (category) results = results.filter(r => r.category === category);
  if (location) results = results.filter(r => r.location.toLowerCase() === location.toLowerCase());
  if (minPrice) results = results.filter(r => r.price >= Number(minPrice));
  if (maxPrice) results = results.filter(r => r.price <= Number(maxPrice));

  return c.json({
    count: results.length,
    data: results,
    updated: new Date().toISOString(),
  });
});

app.get('/commodities/:id', (c) => {
  const item = commodityPrices.find(r => r.id === c.req.param('id'));
  if (!item) return c.json({ error: 'Not found' }, 404);
  return c.json(item);
});

app.get('/rates', (c) => c.json({
  count: exchangeRates.length,
  data: exchangeRates,
  updated: new Date().toISOString(),
}));

app.get('/rates/:pair', (c) => {
  const rate = exchangeRates.find(r => r.pair === c.req.param('pair').toUpperCase());
  if (!rate) return c.json({ error: 'Not found' }, 404);
  return c.json(rate);
});

app.get('/search', (c) => {
  const q = c.req.query('q')?.toLowerCase();
  if (!q) return c.json({ error: 'Search query required' }, 400);
  
  const results = commodityPrices.filter(r => 
    r.commodity.toLowerCase().includes(q) || 
    r.market.toLowerCase().includes(q) ||
    r.location.toLowerCase().includes(q)
  );
  
  return c.json({ query: q, count: results.length, data: results });
});

app.get('/summary', (c) => {
  const categories = [...new Set(commodityPrices.map(r => r.category))];
  const locations = [...new Set(commodityPrices.map(r => r.location))];
  return c.json({
    totalCommodities: commodityPrices.length,
    categories,
    locations,
    currencies: [...new Set(commodityPrices.map(r => r.currency))],
    exchangeRatePairs: exchangeRates.length,
    lastUpdated: commodityPrices[0]?.date,
  });
});

const port = Number(process.env.PORT) || 3000;
console.log(`Sokoni API running at http://localhost:${port}`);
serve({ fetch: app.fetch, port });
