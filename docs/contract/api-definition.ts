import { z } from 'zod';

// ----------------------------------------------------------------------
// 1. Common Schemas
// ----------------------------------------------------------------------
export const ErrorSchema = z.object({
  error: z.boolean(),
  message: z.string(),
});

// ----------------------------------------------------------------------
// 2. Endpoint Definitions
// ----------------------------------------------------------------------

export const HealthCheckRequest = z.void(); // No body/query
export const HealthCheckResponse = z.object({
  status: z.literal('ok'),
  timestamp: z.string(),
  version: z.string(),
});

export const EchoRequest = z.object({
  message: z.string(),
});
export const EchoResponse = z.object({
  original: z.string(),
  echo: z.string(),
  length: z.number(),
});

// ----------------------------------------------------------------------
// 3. API Contract Registry
//    This object is the source of truth for the generator.
// ----------------------------------------------------------------------

export const ApiContract = {
  // Check System Status
  healthCheck: {
    method: 'GET',
    path: '/health',
    description: 'Checks if the backend (n8n) is reachable.',
    request: HealthCheckRequest,
    response: HealthCheckResponse,
  },
  // Echo Message (Demo)
  echo: {
    method: 'POST',
    path: '/echo',
    description: 'Echoes back the message. Useful for testing connectivity.',
    request: EchoRequest,
    response: EchoResponse,
  },
} as const;

export type ApiContractType = typeof ApiContract;
