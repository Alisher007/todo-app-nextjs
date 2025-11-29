// frontend/apps/web/lib/api.ts
import { ApiClient } from '@frontend/types/api';
import type { Session } from 'next-auth';

export async function getApiClient(session?: Session | null) {
  const baseUrl = process.env.API_URL || 'http://localhost:8000/api';
  return new ApiClient({
    BASE: baseUrl,
    HEADERS: {
      ...(session && {
        Authorization: `Bearer ${session.accessToken}`
      })
    }
  })
}

