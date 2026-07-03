"use client";

import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";

const authStorageKey = "venzo-admin-auth";

type AuthSession = {
  username: string;
  displayName: string;
  role: string;
};

type SignInInput = {
  username: string;
  password: string;
};

type AuthContextValue = {
  ready: boolean;
  authenticated: boolean;
  session: AuthSession | null;
  signIn: (input: SignInInput) => Promise<void>;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function createSession(username: string): AuthSession {
  return {
    username,
    displayName: username.includes("@") ? username.split("@")[0] : username,
    role: "Admin"
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [session, setSession] = useState<AuthSession | null>(null);

  useEffect(() => {
    let isMounted = true;

    queueMicrotask(() => {
      if (!isMounted) return;

      const storedValue = window.localStorage.getItem(authStorageKey);

      if (storedValue) {
        try {
          setSession(JSON.parse(storedValue) as AuthSession);
        } catch {
          window.localStorage.removeItem(authStorageKey);
        }
      }

      setReady(true);
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      ready,
      authenticated: Boolean(session),
      session,
      async signIn({ username, password }) {
        const normalizedUsername = username.trim();

        if (!normalizedUsername || !password) {
          throw new Error("请输入账号和密码。");
        }

        const nextSession = createSession(normalizedUsername);
        window.localStorage.setItem(authStorageKey, JSON.stringify(nextSession));
        setSession(nextSession);
      },
      signOut() {
        window.localStorage.removeItem(authStorageKey);
        setSession(null);
      }
    }),
    [ready, session]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider.");
  }

  return context;
}
