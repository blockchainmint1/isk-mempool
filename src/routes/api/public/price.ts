import { createFileRoute } from "@tanstack/react-router";
import { getIskPrice } from "@/lib/isk/price.functions";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Max-Age": "86400",
  "Cache-Control": "public, max-age=30",
  "Content-Type": "application/json",
};

export const Route = createFileRoute("/api/public/price")({
  server: {
    handlers: {
      OPTIONS: async () => new Response(null, { status: 204, headers: CORS }),
      GET: async () => {
        try {
          const price = await getIskPrice();
          if (!price) {
            return new Response(
              JSON.stringify({ error: "price unavailable" }),
              { status: 503, headers: CORS },
            );
          }
          return new Response(JSON.stringify(price), { status: 200, headers: CORS });
        } catch (e) {
          return new Response(
            JSON.stringify({ error: e instanceof Error ? e.message : "unknown" }),
            { status: 500, headers: CORS },
          );
        }
      },
    },
  },
});
