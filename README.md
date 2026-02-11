# Antigravity Starter Kit v3 (Backend-First Edition)

This is the definitive Monorepo Starter Kit for building robust applications using **n8n** as a backend and **Next.js** as a frontend, strictly following the **Contract-Driven Development** methodology.

## 🚀 Key Features

- **Backend-First**: Logic resides in n8n workflows, not custom server code.
- **Contract-Driven**: API schemas are defined in `docs/contract/api-definition.ts` (Zod), serving as the Single Source of Truth.
- **Type-Safe Client Generation**: `npm run generate:client` automatically produces strictly typed frontend clients.
- **Monorepo**: Dependencies and scripts are managed efficiently across `apps/frontend` and `packages/backend-n8n`.

## 📂 Directory Structure

```
/
├── .agent/               # 🧠 Antigravity Agent Configuration
├── apps/
│   ├── frontend/         # 💻 Next.js Application (Client of n8n)
│   └── mobile/           # 📱 Expo (React Native) Placeholder
├── packages/
│   └── backend-n8n/      # ⚙️ n8n Workflows & Docker Compose
├── docs/
│   └── contract/         # 📜 API Definition (Zod Schema)
└── tools/                # 🛠️ Code Generators
```

## 🛠️ Quick Start

### 1. Setup & Install

```bash
git clone https://github.com/hattaphilo-sys/antigravity-starter-kit-v2.git
cd antigravity-starter-kit-v2
npm install
```

### 2. Start Backend (n8n)

```bash
cd packages/backend-n8n
docker-compose up -d
```

Access n8n at `http://localhost:5678`.

### 3. Generate Client (Optional, if you changed contract)

```bash
npm run generate:client
```

### 4. Start Frontend

```bash
npm run dev
```

Access the app at `http://localhost:3000`.

## 🔄 Development Workflow

1.  **Define**: Edit `docs/contract/api-definition.ts` to add a new endpoint schema.
2.  **Generate**: Run `npm run generate:client` to update `apps/frontend/src/lib/api/generated.ts`.
3.  **Implement UI**: Use the typed client in `apps/frontend`.
4.  **Implement Logic**: Create a matching webhook workflow in n8n.

## 📝 License

ISC
