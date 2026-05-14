import { getToken } from '../auth/tokenStore';

const BASE = process.env.EXPO_PUBLIC_BACKEND_URL || '';

export type AuthUser = {
  user_id: string;
  email: string;
  name: string;
  picture?: string;
};

async function request<T>(
  path: string,
  init: RequestInit & { auth?: boolean } = {}
): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(init.headers as Record<string, string> | undefined),
  };
  if (init.auth !== false) {
    const t = await getToken();
    if (t) headers['Authorization'] = `Bearer ${t}`;
  }
  const res = await fetch(`${BASE}/api${path}`, {
    ...init,
    headers,
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`API ${res.status}: ${err}`);
  }
  return res.json() as Promise<T>;
}

export const api = {
  authMe: () => request<AuthUser | null>('/auth/me'),
  authSession: (session_token: string) =>
    request<{ user: AuthUser }>('/auth/session', {
      method: 'POST',
      body: JSON.stringify({ session_token }),
      auth: false,
    }),
  authLogout: () => request<{ ok: boolean }>('/auth/logout', { method: 'POST' }),

  syncProgress: (payload: any) =>
    request<any>('/progress/sync', { method: 'POST', body: JSON.stringify(payload) }),
  getProgress: (uid: string) => request<any>(`/progress/${uid}`),

  recordLevel: (payload: any) =>
    request<any>('/levels/record', { method: 'POST', body: JSON.stringify(payload) }),

  leaderboard: (limit = 50) =>
    request<{ userId: string; name?: string; totalStars: number; completedLevels: number }[]>(
      `/leaderboard?limit=${limit}`
    ),

  dailyToday: () => request<any>('/daily/today'),
  dailySubmit: (payload: { dateStr: string; stars: number; moves: number }) =>
    request<any>('/daily/submit', { method: 'POST', body: JSON.stringify(payload) }),
  dailyLeaderboard: (dateStr: string) =>
    request<{ name: string; stars: number; moves: number; userId: string }[]>(
      `/daily/leaderboard?dateStr=${dateStr}`
    ),
};
