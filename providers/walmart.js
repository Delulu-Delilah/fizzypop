const { fetch } = require('undici');

const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY;
const RAPIDAPI_HOST = process.env.RAPIDAPI_HOST || 'walmart-data.p.rapidapi.com';

async function searchWalmart(query, zip) {
  if (!RAPIDAPI_KEY) {
    return mockSearch(query, zip);
  }

  try {
    const url = new URL(`https://${RAPIDAPI_HOST}/search`);
    url.searchParams.set('query', query);
    url.searchParams.set('page', '1');
    url.searchParams.set('zip', String(zip));

    const response = await fetch(url, {
      headers: {
        'x-rapidapi-key': RAPIDAPI_KEY,
        'x-rapidapi-host': RAPIDAPI_HOST,
      },
    });

    if (!response.ok) {
      // Fallback to mock if API fails
      return mockSearch(query, zip);
    }

    const data = await response.json();
    return normalizeResults(data, query, zip);
  } catch (_err) {
    return mockSearch(query, zip);
  }
}

function normalizeResults(raw, query, zip) {
  // Attempt to handle common shapes; otherwise fallback to mock
  const items = [];
  const candidates = raw?.data ?? raw?.items ?? raw?.products ?? [];
  for (const it of candidates.slice(0, 10)) {
    items.push({
      id: String(it?.usItemId || it?.id || `${zip}-${Math.random().toString(36).slice(2, 8)}`),
      title: String(it?.name || it?.title || query),
      price: typeof it?.price === 'number' ? it.price : (it?.primaryOffer?.offerPrice ?? it?.priceInfo?.currentPrice ?? null),
      image: it?.imageUrl || it?.image || it?.thumbnail || null,
      url: it?.productUrl || it?.url || (it?.canonicalUrl ? `https://walmart.com${it.canonicalUrl}` : null),
      rating: it?.rating || it?.averageRating || null,
      availability: it?.availability || it?.fulfillmentSummary || null,
    });
  }
  return items.length ? items : mockSearch(query, zip);
}

function mockSearch(query, zip) {
  const seed = hashCode(`${query}-${zip}`);
  const base = [
    { name: `${capitalize(query)} - Standard`, price: 9.99 },
    { name: `${capitalize(query)} - Plus`, price: 19.99 },
    { name: `${capitalize(query)} - Pro`, price: 29.99 },
    { name: `${capitalize(query)} - Premium`, price: 39.99 },
  ];
  return base.map((b, i) => ({
    id: `${zip}-${i}-${(seed + i) % 10000}`,
    title: b.name,
    price: Number((b.price + ((seed % 7) - 3) * 0.5).toFixed(2)),
    image: `https://picsum.photos/seed/${encodeURIComponent(query)}-${zip}-${i}/300/300`,
    url: `https://www.walmart.com/search?q=${encodeURIComponent(query)}`,
    rating: ((seed % 50) / 10 + 0.5).toFixed(1),
    availability: 'in_stock',
  }));
}

function hashCode(str) {
  let h = 0;
  for (let i = 0; i < str.length; i += 1) {
    h = ((h << 5) - h) + str.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

function capitalize(s) {
  if (!s) return s;
  return s.charAt(0).toUpperCase() + s.slice(1);
}

module.exports = { searchWalmart };
