import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Platform } from 'react-native';
import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';
import { api, AuthUser } from '../api/client';
import { clearToken, getToken, setToken } from './tokenStore';

type AuthState = {
  user: AuthUser | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  refresh: () => Promise<void>;
};

const AuthContext = createContext<AuthState | null>(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
}

const AUTH_BASE = 'https://auth.emergentagent.com';
const SESSION_DATA_URL = 'https://demobackend.emergentagent.com/auth/v1/env/oauth/session-data';

function parseSessionId(url: string): string | null {
  try {
    const u = new URL(url);
    // Hash fragment ?
    if (u.hash && u.hash.includes('session_id=')) {
      const params = new URLSearchParams(u.hash.replace(/^#/, ''));
      const sid = params.get('session_id');
      if (sid) return sid;
    }
    const q = u.searchParams.get('session_id');
    if (q) return q;
  } catch {
    // ignore
  }
  return null;
}

async function exchangeSessionId(sessionId: string): Promise<string | null> {
  try {
    const res = await fetch(SESSION_DATA_URL, {
      method: 'GET',
      headers: { 'X-Session-ID': sessionId },
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data.session_token ?? null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  const finalizeSession = useCallback(async (sessionToken: string) => {
    try {
      const { user: u } = await api.authSession(sessionToken);
      await setToken(sessionToken);
      setUser(u);
    } catch (e) {
      // ignore
    }
  }, []);

  const refresh = useCallback(async () => {
    const t = await getToken();
    if (!t) {
      setUser(null);
      return;
    }
    try {
      const me = await api.authMe();
      setUser(me);
    } catch {
      await clearToken();
      setUser(null);
    }
  }, []);

  // Process any session_id from URL on mount (web + cold-start mobile)
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        // Web: parse window.location
        if (Platform.OS === 'web' && typeof window !== 'undefined') {
          const sid = parseSessionId(window.location.href);
          if (sid) {
            const sessionToken = await exchangeSessionId(sid);
            if (sessionToken) await finalizeSession(sessionToken);
            try {
              window.history.replaceState(null, '', window.location.pathname);
            } catch {}
          }
        } else {
          const initial = await Linking.getInitialURL();
          if (initial) {
            const sid = parseSessionId(initial);
            if (sid) {
              const sessionToken = await exchangeSessionId(sid);
              if (sessionToken) await finalizeSession(sessionToken);
            }
          }
        }
        await refresh();
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    const sub = Linking.addEventListener('url', async ({ url }) => {
      const sid = parseSessionId(url);
      if (sid) {
        const sessionToken = await exchangeSessionId(sid);
        if (sessionToken) await finalizeSession(sessionToken);
      }
    });
    return () => {
      mounted = false;
      sub.remove();
    };
  }, [finalizeSession, refresh]);

  const signInWithGoogle = useCallback(async () => {
    try {
      let redirectUrl: string;
      if (Platform.OS === 'web' && typeof window !== 'undefined') {
        redirectUrl = window.location.origin + '/';
      } else {
        redirectUrl = Linking.createURL('auth');
      }
      const authUrl = `${AUTH_BASE}/?redirect=${encodeURIComponent(redirectUrl)}`;
      if (Platform.OS === 'web') {
        if (typeof window !== 'undefined') {
          window.location.href = authUrl;
        }
        return;
      }
      const result = await WebBrowser.openAuthSessionAsync(authUrl, redirectUrl);
      if (result.type === 'success' && result.url) {
        const sid = parseSessionId(result.url);
        if (sid) {
          const sessionToken = await exchangeSessionId(sid);
          if (sessionToken) await finalizeSession(sessionToken);
        }
      }
    } catch {
      // ignore
    }
  }, [finalizeSession]);

  const signOut = useCallback(async () => {
    try {
      await api.authLogout();
    } catch {}
    await clearToken();
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, signInWithGoogle, signOut, refresh }}>
      {children}
    </AuthContext.Provider>
  );
}
