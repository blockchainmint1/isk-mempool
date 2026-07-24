// Iskander Coin network constants + self-hosted API endpoints.
export const ISK_NETWORK = {
  ticker: "ISK",
  name: "Iskander Coin",
  pubKeyHash: 0x42,
  scriptHash: 0x32,
  wif: 0xc2,
  decimals: 8,
  satsPerCoin: 100_000_000,
  blockTimeSec: 180,
  addressPrefix: "T",
} as const;

// Our own backend (mempool-api + custom indexer behind nginx on EC2).
export const ISK_API_BASE = "https://api.mempool.iskandercoin.com/api";
export const ISK_WS_URL = "wss://api.mempool.iskandercoin.com/api/v1/ws";

