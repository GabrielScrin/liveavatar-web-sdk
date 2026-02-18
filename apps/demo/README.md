# Liveavatar NextJS Demo

This is a quick demo to demonstrate the various capabilities of the LiveAvatar Web SDK.

## Installation

This demo was built with NextJS, TailwindCSS and pnpm.

### Prerequisites

- Node.js 22+
- Corepack enabled (recommended to run pnpm)

### Setup

From repository root:

```bash
corepack pnpm install
```

Create `apps/demo/.env.local` from `apps/demo/.env.example`, then set:

- `LIVEAVATAR_API_KEY` (required for FULL and LITE sessions)
- `OPENAI_API_KEY` and `ELEVENLABS_API_KEY` (required only for LITE text/chat flows)

### Run the demo

From repository root:

```bash
corepack pnpm build
corepack pnpm run demo
```

Or from `apps/demo`:

```bash
corepack pnpm dev
```

Navigate to [http://localhost:3001](http://localhost:3001).
