"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
<<<<<<< HEAD
=======
import { ApiError } from "@/lib/services/api-client";
import * as authService from "@/lib/services/auth";
import { getAuthToken } from "@/lib/services/api-client";
import type { AddressDTO, LoginDTO, RegisterDTO, UserDTO } from "@/lib/types";
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)

export type Role = "customer" | "admin";

export type Session = {
  email: string;
<<<<<<< HEAD
  role: Role;
};

const STORAGE_KEY = "novacart-session";

type AuthContextValue = {
  session: Session | null;
  signIn: (email: string, password: string) => { ok: boolean; error?: string };
  signOut: () => void;
=======
  displayName: string;
  role: Role;
  roles: string[];
};

type AuthContextValue = {
  session: Session | null;
  user: UserDTO | null;
  isLoading: boolean;
  error: string | null;
  signIn: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  register: (data: RegisterDTO) => Promise<{ ok: boolean; error?: string }>;
  signOut: () => void;
  refreshUser: () => Promise<void>;
  checkEmailExists: (email: string) => Promise<boolean>;
  getAddress: () => Promise<AddressDTO | null>;
  updateAddress: (address: AddressDTO) => Promise<{ ok: boolean; error?: string }>;
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
  isSignedIn: boolean;
  isAdmin: boolean;
};

const AuthContext = createContext<AuthContextValue | null>(null);

<<<<<<< HEAD
function loadSession(): Session | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Session;
    if (!parsed?.email || !parsed?.role) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(() => loadSession());

  useEffect(() => {
    if (session) localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    else localStorage.removeItem(STORAGE_KEY);
  }, [session]);

  const signIn = useCallback((email: string, password: string) => {
    const normalized = email.trim().toLowerCase();
    const pass = password.trim();

    // Demo credentials
    if (normalized === "admin@novacart.ai" && pass === "Admin1234") {
      setSession({ email: normalized, role: "admin" });
      return { ok: true as const };
    }
    if (normalized === "user@novacart.ai" && pass === "User1234") {
      setSession({ email: normalized, role: "customer" });
      return { ok: true as const };
    }

    return { ok: false as const, error: "Invalid demo credentials." };
  }, []);

  const signOut = useCallback(() => setSession(null), []);
=======
function toSession(user: UserDTO): Session {
  const isAdmin = user.roles.some(
    (r) => r.toLowerCase() === "admin" || r.toLowerCase() === "superadmin",
  );
  return {
    email: user.email,
    displayName: user.displayName,
    role: isAdmin ? "admin" : "customer",
    roles: user.roles,
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserDTO | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshUser = useCallback(async () => {
    const token = getAuthToken();
    if (!token) {
      setUser(null);
      return;
    }
    try {
      const current = await authService.getCurrentUser();
      setUser(current);
      setError(null);
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) {
        authService.logoutLocal();
        setUser(null);
      }
    }
  }, []);

  useEffect(() => {
    void (async () => {
      setIsLoading(true);
      await refreshUser();
      setIsLoading(false);
    })();
  }, [refreshUser]);

  useEffect(() => {
    const onUnauthorized = () => {
      authService.logoutLocal();
      setUser(null);
    };
    window.addEventListener("auth:unauthorized", onUnauthorized);
    return () => window.removeEventListener("auth:unauthorized", onUnauthorized);
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    try {
      const credentials: LoginDTO = { email: email.trim(), password };
      const result = await authService.login(credentials);
      setUser(result);
      setError(null);
      return { ok: true as const };
    } catch (e) {
      const msg = e instanceof ApiError ? e.message : "Login failed. Please try again.";
      setError(msg);
      return { ok: false as const, error: msg };
    }
  }, []);

  const register = useCallback(async (data: RegisterDTO) => {
    try {
      const result = await authService.register(data);
      setUser(result);
      setError(null);
      return { ok: true as const };
    } catch (e) {
      const msg = e instanceof ApiError ? e.message : "Registration failed. Please try again.";
      setError(msg);
      return { ok: false as const, error: msg };
    }
  }, []);

  const signOut = useCallback(() => {
    authService.logoutLocal();
    setUser(null);
    setError(null);
  }, []);

  const checkEmailExists = useCallback(async (email: string) => {
    return authService.checkEmailExists(email);
  }, []);

  const getAddress = useCallback(async () => {
    try {
      return await authService.getAddress();
    } catch {
      return null;
    }
  }, []);

  const updateAddress = useCallback(async (address: AddressDTO) => {
    try {
      await authService.updateAddress(address);
      return { ok: true as const };
    } catch (e) {
      const msg = e instanceof ApiError ? e.message : "Failed to update address.";
      return { ok: false as const, error: msg };
    }
  }, []);

  const session = useMemo(() => (user ? toSession(user) : null), [user]);
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
<<<<<<< HEAD
      signIn,
      signOut,
      isSignedIn: !!session,
      isAdmin: session?.role === "admin",
    }),
    [session, signIn, signOut],
=======
      user,
      isLoading,
      error,
      signIn,
      register,
      signOut,
      refreshUser,
      checkEmailExists,
      getAddress,
      updateAddress,
      isSignedIn: !!session,
      isAdmin: session?.role === "admin",
    }),
    [
      session,
      user,
      isLoading,
      error,
      signIn,
      register,
      signOut,
      refreshUser,
      checkEmailExists,
      getAddress,
      updateAddress,
    ],
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
<<<<<<< HEAD

=======
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
