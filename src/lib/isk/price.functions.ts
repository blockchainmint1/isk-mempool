import { createServerFn } from "@tanstack/react-start";

export interface IskPrice {
  usd: number;
  btc: number;
  change24h: number;
  marketCap: number;
  volume24h: number;
  updatedAt: string;
  source: string;
}

interface CacheEntry {
  data: IskPrice;
  fetchedAt: number;
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const g = globalThis as any;
g.__iskPriceCache = g.__iskPriceCache as CacheEntry | undefined;

// ISK trades on BitMart as the spot pair `ISK$_USDT`.
const BITMART_SYMBOL = "ISK$_USDT";
const BITMART_URL = `https://api-cloud.bitmart.com/spot/quotation/v3/ticker?symbol=${encodeURIComponent(BITMART_SYMBOL)}`;

interface BitmartTicker {
  symbol: string;
  last: string;
  open_24h: string;
  high_24h: string;
  low_24h: string;
  fluctuation: string; // fractional change over 24h, e.g. "-0.14077"
  v_24h: string; // base volume
  qv_24h: string; // quote (USDT) volume
  ts: string;
}

async function fetchFromBitmart(): Promise<IskPrice> {
  const res = await fetch(BITMART_URL, { headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error(`BitMart ${res.status}: ${await res.text()}`);
  const json = (await res.json()) as { code: number; message?: string; data?: BitmartTicker };
  const d = json.data;
  if (!d || !d.last) throw new Error(`BitMart returned no ticker for ${BITMART_SYMBOL}`);

  const usd = Number(d.last);
  const fluctuation = Number(d.fluctuation);
  return {
    usd,
    btc: 0,
    change24h: Number.isFinite(fluctuation) ? fluctuation * 100 : 0,
    // No circulating-supply feed on the exchange endpoint; supply-derived
    // market cap is computed separately from /api/v1/supply.
    marketCap: 0,
    volume24h: Number(d.qv_24h) || 0,
    updatedAt: new Date(Number(d.ts) || Date.now()).toISOString(),
    source: "bitmart",
  };
}

export const getIskPrice = createServerFn({ method: "GET" }).handler(
  async (): Promise<IskPrice | null> => {
    const now = Date.now();
    const cached = g.__iskPriceCache as CacheEntry | undefined;
    if (cached && now - cached.fetchedAt < 60_000) return cached.data;

    try {
      const data = await fetchFromBitmart();
      g.__iskPriceCache = { data, fetchedAt: now };
      return data;
    } catch (e) {
      console.error("getIskPrice failed", e);
      // Serve stale cache if we have it
      return cached?.data ?? null;
    }
  },
);
