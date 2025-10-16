import React, { useEffect, useMemo, useState } from 'react';

type StateInfo = { code: string; name: string };

type Product = {
  id: string;
  title: string;
  price: number | null;
  image: string | null;
  url: string | null;
  rating: number | string | null;
};

type Group = {
  stateCode: string;
  stateName: string;
  zip: string;
  locationLabel: string;
  items: Product[];
};

type SearchResponse = {
  state: { code: string; name: string };
  query: string;
  groups: Group[];
};

export function App() {
  const [states, setStates] = useState<StateInfo[]>([]);
  const [stateCode, setStateCode] = useState('CA');
  const [query, setQuery] = useState('laptop');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<SearchResponse | null>(null);

  useEffect(() => {
    fetch('/api/states').then(r => r.json()).then(setStates).catch(() => setStates([]));
  }, []);

  const canSearch = useMemo(() => stateCode && query.trim().length > 1, [stateCode, query]);

  async function onSearch(e?: React.FormEvent) {
    e?.preventDefault();
    if (!canSearch) return;
    setLoading(true);
    setError(null);
    setData(null);
    try {
      const resp = await fetch(`/api/search?state=${encodeURIComponent(stateCode)}&q=${encodeURIComponent(query)}`);
      if (!resp.ok) throw new Error(`Request failed: ${resp.status}`);
      const json = await resp.json();
      setData(json);
    } catch (err: any) {
      setError(err?.message || 'Search failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <div className="header">
        <div className="title">Walmart State Product Search</div>
        <form className="form" onSubmit={onSearch}>
          <select className="select" value={stateCode} onChange={(e) => setStateCode(e.target.value)}>
            {states.map(s => (
              <option key={s.code} value={s.code}>{s.code} · {s.name}</option>
            ))}
          </select>
          <input className="input" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search for a product (e.g., TV, headphones)" />
          <button className="button" type="submit" disabled={!canSearch || loading}>{loading ? 'Searching…' : 'Search'}</button>
        </form>
      </div>

      {error && <div className="card" role="alert">{error}</div>}

      {data && (
        <div className="results">
          {data.groups.map(group => (
            <div className="group" key={group.zip}>
              <div className="groupHeader">
                <div className="groupTitle">{group.locationLabel}</div>
                <div className="muted">{group.items.length} result{group.items.length === 1 ? '' : 's'}</div>
              </div>
              <div className="items">
                {group.items.map(item => (
                  <a className="item" key={item.id} href={item.url || '#'} target="_blank" rel="noreferrer">
                    <img className="thumb" src={item.image || `https://picsum.photos/seed/${encodeURIComponent(item.title)}/100/100`} alt="" />
                    <div className="meta">
                      <div>{item.title}</div>
                      <div className="price">{item.price ? `$${item.price}` : '—'}</div>
                      <div className="muted">Rating: {item.rating || 'N/A'}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="footer">Tip: choose a state and search to see location-specific results. Without API key, mock data is used.</div>
    </div>
  );
}
