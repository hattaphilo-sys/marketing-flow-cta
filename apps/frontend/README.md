# Frontend Application (Next.js)

This application is built with **Next.js** and designed to consume APIs defined in `docs/contract`.

## 📦 Generated Client

The API client is automatically generated based on the contract.
**Do not edit `src/lib/api/generated.ts` manually.**

Instead, update the contract and run:

```bash
# From root
npm run generate:client
```

## 💻 Usage

Import the client instance:

```typescript
import { client } from "@/lib/api/client";

async function loadData() {
  const data = await client.healthCheck();
  console.log(data.status);
}
```

## 🚀 Scripts

- `npm run dev`: Start development server.
- `npm run build`: Build for production.
- `npm run start`: Start production server.
- `npm run lint`: Run ESLint.
