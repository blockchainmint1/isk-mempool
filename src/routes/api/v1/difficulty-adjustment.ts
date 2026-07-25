import { createFileRoute } from "@tanstack/react-router";
import { ISK_NETWORK } from "@/lib/isk/network";
import { CORS_HEADERS, errorResponse, optionsHandler } from "@/lib/api/cors";

const BACKEND = () => process.env.ISK_API_URL || "https://api.mempool.iskandercoin.com/api";
const RETARGET_BLOCKS = 480;

interface ApiBlock {
  height: number;
  timestamp: number;
  difficulty: number;
}

async function fetchTipHeight() {
  const res = await fetch(`${BACKEND()}/v1/blocks/tip/height`, {
    headers: { Accept: "text/plain" },
  });
  if (!res.ok) throw new Error(`tip ${res.status}`);
  const height = Number(await res.text());
  if (!Number.isFinite(height)) throw new Error("invalid tip height");
  return height;
}

async function fetchBlockAt(height: number) {
  const res = await fetch(`${BACKEND()}/v1/blocks/${height}`, {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`blocks ${height} ${res.status}`);
  const blocks = (await res.json()) as ApiBlock[];
  const exact = blocks.find((block) => block.height === height);
  return exact ?? blocks[0];
}

export const Route = createFileRoute("/api/v1/difficulty-adjustment")({
  server: {
    handlers: {
      OPTIONS: optionsHandler,
      GET: async () => {
        let tip: number;
        let tipBlock: ApiBlock | undefined;
        let epochStartBlock: ApiBlock | undefined;

        try {
          tip = await fetchTipHeight();
          const previousRetarget = tip - (tip % RETARGET_BLOCKS);
          [tipBlock, epochStartBlock] = await Promise.all([
            fetchBlockAt(tip),
            fetchBlockAt(Math.max(0, previousRetarget)),
          ]);
        } catch (e) {
          console.error("difficulty adjustment lookup failed", e);
          return errorResponse("Upstream unavailable", 502);
        }

        if (!tipBlock || !epochStartBlock) {
          return errorResponse("Upstream unavailable", 502);
        }

        const previousRetarget = tip - (tip % RETARGET_BLOCKS);
        const nextRetargetHeight = previousRetarget + RETARGET_BLOCKS;
        const progressBlocks = Math.max(1, tip - previousRetarget);
        const remainingBlocks = Math.max(0, nextRetargetHeight - tip);
        const targetBlockTime = ISK_NETWORK.blockTimeSec;
        const elapsed = Math.max(1, tipBlock.timestamp - epochStartBlock.timestamp);
        const timeAvg = elapsed / progressBlocks;
        const expectedElapsed = progressBlocks * targetBlockTime;
        const difficultyChange = ((expectedElapsed / elapsed) - 1) * 100;
        const remainingTime = Math.round(remainingBlocks * timeAvg);
        const estimatedRetargetDate = Math.round(Date.now() / 1000 + remainingTime);

        const body = {
          progressPercent: (progressBlocks / RETARGET_BLOCKS) * 100,
          difficultyChange,
          estimatedRetargetDate,
          remainingBlocks,
          remainingTime,
          previousRetarget,
          nextRetargetHeight,
          timeAvg,
          timeOffset: Math.round(elapsed - expectedElapsed),
        };

        return new Response(JSON.stringify(body), {
          status: 200,
          headers: {
            "Content-Type": "application/json",
            "Cache-Control": "public, max-age=60, s-maxage=60",
            ...CORS_HEADERS,
          },
        });
      },
    },
  },
});
