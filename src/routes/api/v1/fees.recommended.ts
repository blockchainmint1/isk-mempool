import { createFileRoute } from "@tanstack/react-router";
import { CORS_HEADERS, errorResponse, optionsHandler } from "@/lib/api/cors";

const BACKEND = () => process.env.ISK_API_URL || "https://api.mempool.iskandercoin.com/api";

type FeeEstimates = Record<string, number>;

function pickFee(estimates: FeeEstimates, keys: string[], fallback = 1) {
  for (const key of keys) {
    const value = estimates[key];
    if (Number.isFinite(value) && value > 0) return Math.max(1, Math.ceil(value));
  }
  return fallback;
}

export const Route = createFileRoute("/api/v1/fees/recommended")({
  server: {
    handlers: {
      OPTIONS: optionsHandler,
      GET: async () => {
        let estimates: FeeEstimates;
        try {
          const res = await fetch(`${BACKEND()}/fee-estimates`, {
            headers: { Accept: "application/json" },
          });
          if (!res.ok) return errorResponse("Upstream unavailable", 502);
          estimates = (await res.json()) as FeeEstimates;
        } catch (e) {
          console.error("fee estimate lookup failed", e);
          return errorResponse("Upstream unavailable", 502);
        }

        const minimumFee = pickFee(estimates, ["1008", "504", "144", "20", "10", "6", "3", "2", "1"]);
        const body = {
          fastestFee: pickFee(estimates, ["1", "2", "3"], minimumFee),
          halfHourFee: pickFee(estimates, ["3", "2", "4", "6"], minimumFee),
          hourFee: pickFee(estimates, ["6", "10", "20"], minimumFee),
          economyFee: pickFee(estimates, ["144", "504", "1008", "20"], minimumFee),
          minimumFee,
        };

        return new Response(JSON.stringify(body), {
          status: 200,
          headers: {
            "Content-Type": "application/json",
            "Cache-Control": "public, max-age=15, s-maxage=15",
            ...CORS_HEADERS,
          },
        });
      },
    },
  },
});
