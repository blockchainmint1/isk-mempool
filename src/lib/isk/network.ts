// Iskander Coin network constants + self-hosted API endpoints.
export const ISK_NETWORK = {
  ticker: "ISK",
  name: "Iskander Coin",
  pubKeyHash: 0x2d,
  scriptHash: 0x2c,
  wif: 0xad,
  decimals: 8,
  satsPerCoin: 100_000_000,
  blockTimeSec: 180,
  addressPrefix: "K",
  bech32Hrp: "isk",
  coinType: 969696,
} as const;

// Our own backend (mempool-api + custom indexer behind nginx on EC2).
// Override per-environment with VITE_ISK_API_BASE / VITE_ISK_WS_URL.
const envBase = import.meta.env.VITE_ISK_API_BASE as string | undefined;
const envWs = import.meta.env.VITE_ISK_WS_URL as string | undefined;

export const ISK_API_BASE = envBase || "https://api.mempool.iskandercoin.com/api";
export const ISK_WS_URL = envWs || "wss://api.mempool.iskandercoin.com/api/v1/ws";

// Custom indexer host (richlist / supply / address extras). Lives on the
// dedicated EC2 API box; falls back to the main backend host.
export const ISK_INDEXER_BASE =
  (import.meta.env.VITE_ISK_INDEXER_BASE as string | undefined) || ISK_API_BASE;


