<div align="center">

# ⚡ ISK MEMPOOL

### The Iskander Coin network, made visible.

A real-time block explorer, mempool visualizer, mining dashboard, and public API for **Iskander Coin (ISK)**.

[**Open the explorer**](https://mempool.iskandercoin.com) · [**API documentation**](https://mempool.iskandercoin.com/docs) · [**Iskander Coin**](https://iskandercoin.com) · [**Honest Money Ecosystem**](https://honest.money)

<br>

[![Iskander Coin](https://img.shields.io/badge/network-Iskander%20Coin-ef4444?style=for-the-badge)](https://iskandercoin.com)
[![React 19](https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white)](https://react.dev)
[![TanStack Start](https://img.shields.io/badge/TanStack-Start-0F172A?style=for-the-badge)](https://tanstack.com/start)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![API](https://img.shields.io/badge/public%20API-no%20key%20required-0891B2?style=for-the-badge)](https://mempool.iskandercoin.com/docs)

</div>

---

[![The ISK Mempool dashboard with live network hashrate and block-time charts](docs/assets/isk-mempool-dashboard.png)](https://mempool.iskandercoin.com)

## Explore the chain, not just the numbers

ISK Mempool turns raw blockchain data into a clear, live picture of the network. Follow unconfirmed transactions into projected blocks, inspect confirmed activity, understand fee conditions, and explore the addresses and mining trends shaping Iskander Coin.

The experience is inspired by [mempool.space](https://mempool.space), purpose-built for ISK, and includes first-class support for **Omni-Layer token activity** carried in ISK `OP_RETURN` outputs.

## ✨ What’s inside

|                          |                                                                                                 |
| ------------------------ | ----------------------------------------------------------------------------------------------- |
| **Live mempool**         | Projected blocks, fee-rate buckets, recent transactions, and fee estimates.                     |
| **Block explorer**       | Search by block height, block hash, transaction ID, or ISK address.                             |
| **Transaction details**  | Inputs, outputs, confirmation status, values, fees, and decoded Omni-Layer payloads.            |
| **Address intelligence** | Balances, transaction history, UTXOs, balance charts, activity, and counterparties.             |
| **Mining dashboard**     | Network hashrate, difficulty, pool distribution, and recent miner rewards.                      |
| **Network analytics**    | Block-time, block-size, transaction-count, fee, and reward charts across multiple time windows. |
| **Richlist & supply**    | Explore top ISK addresses and network supply information.                                       |
| **Developer API**        | Public REST and WebSocket feeds following familiar mempool.space patterns.                      |

## 🗺️ Take a look around

| Destination                                               | What you’ll find                                                          |
| --------------------------------------------------------- | ------------------------------------------------------------------------- |
| [**Dashboard**](https://mempool.iskandercoin.com)         | Live chain tip, projected blocks, recent blocks, fees, and network charts |
| [**Mempool**](https://mempool.iskandercoin.com/mempool)   | Unconfirmed transactions and projected next blocks                        |
| [**Blocks**](https://mempool.iskandercoin.com/blocks)     | Confirmed ISK blocks and their transaction activity                       |
| [**Mining**](https://mempool.iskandercoin.com/mining)     | Hashrate, difficulty, mining pools, and rewards                           |
| [**Graphs**](https://mempool.iskandercoin.com/graphs)     | Historical chain activity from one day to three months                    |
| [**Richlist**](https://mempool.iskandercoin.com/richlist) | Top ISK addresses by confirmed unspent balance                            |
| [**API docs**](https://mempool.iskandercoin.com/docs)     | Complete REST and WebSocket reference with copyable examples              |

## 🔌 API in 30 seconds

The public API is **free to use and requires no API key**.

**Base URL**

```text
https://api.mempool.iskandercoin.com
```

**Get the current block height**

```bash
curl -s https://api.mempool.iskandercoin.com/api/v1/blocks/tip/height
```

**Get recommended fee rates**

```bash
curl -s https://api.mempool.iskandercoin.com/api/v1/fees/recommended
```

**Get the current mempool snapshot**

```bash
curl -s https://api.mempool.iskandercoin.com/api/v1/mempool
```

**Get seven days of network hashrate**

```bash
curl -s 'https://api.mempool.iskandercoin.com/api/v1/mining/hashrate?window=1w'
```

**Live WebSocket feed**

```text
wss://api.mempool.iskandercoin.com/api/v1/ws
```

The API also covers blocks, transactions, addresses, UTXOs, mining pools, difficulty adjustments, block-time analytics, the richlist, supply, and Omni-Layer transaction decoding. See the [**full API reference**](https://mempool.iskandercoin.com/docs) for request and response examples.

## 🚀 Run locally

### Prerequisites

- [Node.js](https://nodejs.org) and npm, or [Bun](https://bun.sh)
- Git

### Start the explorer

Clone this repository, then run:

```bash
cd isk-mempool
npm install
npm run dev
```

Using Bun instead:

```bash
bun install
bun run dev
```

Open the local address printed by Vite. The default configuration connects to the live ISK API, so the explorer works without running a local node.

### Production build

```bash
npm run build
```

## ⚙️ Configuration

The public API and WebSocket endpoints can be changed without editing application code:

| Environment variable    | Default                                        |
| ----------------------- | ---------------------------------------------- |
| `VITE_ISK_API_BASE`     | `https://api.mempool.iskandercoin.com/api`     |
| `VITE_ISK_WS_URL`       | `wss://api.mempool.iskandercoin.com/api/v1/ws` |
| `VITE_ISK_INDEXER_BASE` | Falls back to `VITE_ISK_API_BASE`              |

## 🏗️ How it fits together

```text
┌─────────────────────┐
│   ISK Mempool UI    │  React · TanStack Start · Tailwind CSS
└──────────┬──────────┘
           │ REST + WebSocket
           ▼
┌─────────────────────┐
│  Public ISK API     │  nginx · TLS · caching · API routing
└──────────┬──────────┘
           │
     ┌─────┼──────────────┐
     ▼     ▼              ▼
 ISK node  Address indexer  Mempool services
     │     │              │
     └─────┴────── Live ISK blockchain data
```

The frontend uses TanStack Start server routes for public ISK-specific endpoints and computed network analytics. Production infrastructure, including the ISK node, custom address indexer, mempool services, MariaDB, and nginx, lives in [`infra/isk-stack`](infra/isk-stack/).

**Self-hosting guide:** [Deploy the ISK backend stack](infra/isk-stack/README.md)

## 🧰 Project map

```text
src/
├── components/       Explorer visualizations and reusable UI
├── hooks/            Browser hooks
├── lib/
│   ├── api/          Shared API server utilities
│   ├── docs/         API reference content
│   └── isk/          ISK network, formatting, feeds, and analytics
└── routes/           Pages and public API endpoints
infra/isk-stack/      Self-hosted node, indexer, API, and proxy stack
docs/assets/          Documentation artwork
```

## 🛠️ Built with

- [React 19](https://react.dev) — interface
- [TanStack Start](https://tanstack.com/start) — application and server routes
- [TanStack Query](https://tanstack.com/query) — live data fetching and caching
- [Tailwind CSS 4](https://tailwindcss.com) — styling
- [Recharts](https://recharts.org) — network visualizations
- [TypeScript](https://www.typescriptlang.org) — strict, typed application code

---

<div align="center">

**Part of the [Honest Money Ecosystem](https://honest.money).**

[Iskander Coin](https://iskandercoin.com) · [Manifesto](https://mempool.iskandercoin.com/manifesto) · [Terms](https://mempool.iskandercoin.com/terms) · [Privacy](https://mempool.iskandercoin.com/privacy)

Built with [Lovable](https://lovable.dev). Continue developing in the [Lovable project](https://lovable.dev/projects/7da7f3c4-bd40-4a74-ba37-198e656c682a).

</div>
