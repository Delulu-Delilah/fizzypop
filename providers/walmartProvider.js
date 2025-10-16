const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

/**
 * Walmart Search Provider (mock/SerpAPI-ready)
 * For production, plug in SerpAPI or a custom scraper.
 */
const WALMART_BASE = 'https://www.walmart.com/search';

function buildSearchUrl(query, city, stateCode) {
  const params = new URLSearchParams();
  params.set('q', query);
  // For real geo-targeting, you'd set cookies/headers; this is illustrative only.
  // Some providers accept lat/lon, zip, or store ID.
  params.set('location', `${city}, ${stateCode}`);
  return `${WALMART_BASE}?${params.toString()}`;
}

async function searchWalmart({ query, stateCode, cities = [] }) {
  // MOCK: return structured items per city. Replace with real HTTP call to provider.
  const results = await Promise.all(
    cities.map(async (city) => ({
      city,
      stateCode,
      query,
      // Use the built URL for users to click through in UI.
      url: buildSearchUrl(query, city, stateCode),
      items: [
        {
          id: `${stateCode}-${city}-1`,
          title: `${query} in ${city}`,
          price: `$${(Math.random() * 50 + 5).toFixed(2)}`,
          availability: Math.random() > 0.5 ? 'In stock' : 'Out of stock',
          link: buildSearchUrl(query, city, stateCode),
        },
        {
          id: `${stateCode}-${city}-2`,
          title: `${query} Plus in ${city}`,
          price: `$${(Math.random() * 50 + 5).toFixed(2)}`,
          availability: Math.random() > 0.5 ? 'In stock' : 'Out of stock',
          link: buildSearchUrl(query, city, stateCode),
        },
      ],
    }))
  );
  return { provider: 'mock-walmart', results };
}

module.exports = { searchWalmart };
