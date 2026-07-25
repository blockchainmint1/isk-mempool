import { createFileRoute } from "@tanstack/react-router";
import { getIskPrice } from "@/lib/isk/price.functions";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Cache-Control": "public, max-age=30",
  "Content-Type": "application/json",
};

// Mempool-compatible /api/v1/prices shape: { time, USD, EUR, ... }
// We only publish USD (from BitMart ISK$_USDT); other fiats are omitted
// intentionally — clients should treat missing keys as unavailable rather
// than assume a cross-rate we didn't compute.
export const Route = createFileRoute("/api/public/v1-prices")({
  server: {
    handlers: {
      OPTIONS: async () => new Response(null, { status: 204, headers: CORS }),
      GET: async () => {
        const price = await getIskPrice();
        const body = {
          time: Math.floor(Date.now() / 1000),
          USD: price?.usd ?? 0,
        };
        return new Response(JSON.stringify(body), { status: 200, headers: CORS });
      },
    },
  },
});
