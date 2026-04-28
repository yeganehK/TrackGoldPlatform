# TrackGold Platforms

A high-performance **gold price tracking dashboard** built with **Next.js 14** and **AG Grid** — providing real-time price feeds, multi-platform comparison tables, and sortable/filterable data grids for precious metal markets.

## Overview

TrackGold Platforms aggregates gold price data from multiple trading platforms and displays it in a fast, interactive grid. Traders and investors can compare spot prices, premiums, and spreads across platforms at a glance, with instant filtering and sorting without page reloads.

## Features

- **Multi-Platform Comparison** — Side-by-side gold prices from multiple brokers and exchanges
- **AG Grid Data Tables** — Enterprise-grade grid with column sorting, filtering, and row grouping
- **Live Price Updates** — Data refresh without full-page reload
- **Price Spread Analysis** — Automatic best-buy / best-sell highlighting
- **Responsive Layout** — Grid adapts from desktop to mobile viewports
- **Dark Mode** — System-aware theme switching

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript 5 |
| Data Grid | AG Grid Community v32 |
| Styling | Tailwind CSS |
| Package Manager | pnpm |

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
  app/            # Next.js App Router pages and layouts
  components/     # Grid and chart components
  data/           # Price data fetchers and mock data
  lib/            # Utility functions
public/           # Static assets
```

## Configuration

Price source endpoints and refresh intervals are configured in `src/lib/` constants. To add a new platform, implement a fetcher matching the `PlatformPrice` interface and register it in the data aggregator.

## Requirements

- Node.js ≥ 18
- pnpm ≥ 9

## License

MIT
