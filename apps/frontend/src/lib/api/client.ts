import { createApiClient } from './generated';

// In a real app, use environment variables
// const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5678/webhook';
// For demo purposes, we point to n8n webhook URL directly
const API_BASE_URL = 'http://localhost:5678/webhook';

export const client = createApiClient(API_BASE_URL);
