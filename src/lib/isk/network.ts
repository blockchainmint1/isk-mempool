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
export const ISK_API_BASE = "https://api.mempool.iskandercoin.com/api";
export const ISK_WS_URL = "wss://api.mempool.iskandercoin.com/api/v1/ws";

