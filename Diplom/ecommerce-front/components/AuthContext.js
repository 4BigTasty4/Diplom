"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { useSession, signIn, signOut } from "next-auth/react";

const AuthContext = createContext({});

export function AuthProvider({ children }) {
  const { data: session, status, update } = useSession();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [oauthSynced, setOauthSynced] = useState(false);

  const checkUser = useCallback(async () => {
    try {
      const res = await fetch('/api/auth/me');
      const data = await res.json();
      if (data.user) {
        setUser(data.user);
      } else {
        setUser(null);
      }
      return data.user;
    } catch (error) {
      console.error('Error checking user:', error);
      setUser(null);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const syncOAuthSession = useCallback(async () => {
    try {
      await fetch('/api/auth/sync-oauth', {
        method: 'POST',
        credentials: 'include',
      });
    } catch (error) {
      console.error('Error syncing OAuth session:', error);
    }
  }, []);

  useEffect(() => {
    if (status === 'loading') {
      setLoading(true);
      return;
    }

    if (status === 'authenticated' && session?.user) {
      const sessionUser = {
        id: session.user.id || session.user.email,
        email: session.user.email,
        emailVerified: session.user.emailVerified !== false,
        name: session.user.name,
      };
      setUser(sessionUser);
      setLoading(false);
      
      if (!oauthSynced) {
        syncOAuthSession().catch(console.error);
        setOauthSynced(true);
      }
    } else if (status === 'unauthenticated') {
      setOauthSynced(false);
      setTimeout(() => {
        checkUser();
      }, 100);
    }
  }, [session, status, oauthSynced, syncOAuthSession, checkUser]);

  const login = async (email, password) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      
      if (res.ok) {
        await checkUser();
        return { success: true, message: data.message };
      } else {
        return { success: false, error: data.error };
      }
    } catch (error) {
      return { success: false, error: 'Error logging in' };
    }
  };

  const loginWithGoogle = async () => {
    try {
      const frontendUrl = process.env.NEXT_PUBLIC_APP_URL || window.location.origin;
      await signIn('google', { 
        callbackUrl: `${frontendUrl}/`,
        redirect: true,
      });
    } catch (error) {
      console.error('Error signing in with Google:', error);
    }
  };

  const register = async (email, password, name) => {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, name }),
      });
      const data = await res.json();
      
      if (res.ok) {
        return { success: true, message: data.message };
      } else {
        return { success: false, error: data.error };
      }
    } catch (error) {
      return { success: false, error: 'Error registering' };
    }
  };

  const logout = async () => {
    try {
      if (session) {
        await signOut({ callbackUrl: '/' });
      } else {
        await fetch('/api/auth/logout', { method: 'POST' });
      }
      setUser(null);
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, loginWithGoogle, register, logout, checkUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

