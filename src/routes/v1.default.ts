import { createFileRoute } from "@tanstack/react-router";
import { optionsHandler, jsonResponse, errorResponse } from "@/lib/api/cors";
import { getIskPrice } from "@/lib/isk/price.functions";

// Legacy compatibility endpoint for the old iOS/Android Iskander Coin app,
// which hardcodes GET /v1/default and reads `json.price` as a bare number.
// Point price.iskandercoin.com (CNAME) at this project to keep those clients working.
export const Route = createFileRoute("/v1/default")({
  server: {
    handlers: {
      OPTIONS: optionsHandler,
      GET: async () => {
        try {
          const p = await getIskPrice();
          if (!p) return errorResponse("unavailable", 503);
          return jsonResponse(
            { price: p.usd, updatedAt: p.updatedAt, source: p.source },
            { headers: { "Cache-Control": "public, max-age=60, s-maxage=60" } },
          );
        } catch (e) {
          return errorResponse((e as Error).message, 502);
        }
      },
    },
  },
});
