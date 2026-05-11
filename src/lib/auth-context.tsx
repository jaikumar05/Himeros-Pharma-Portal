import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

export type UserRole = "MD" | "MR" | "Doctor";

interface AuthUser {
  name: string;
  role: UserRole;
  email: string;
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: AuthUser | null;
  login: (email: string, password: string, role: UserRole) => boolean;
  logout: () => void;
}

const DEMO_CREDENTIALS: Record<UserRole, { email: string; password: string; user: AuthUser }> = {
  MD: {
    email: "md@himeros.com",
    password: "Himeros@123",
    user: { name: "Dr. Mehta", role: "MD", email: "md@himeros.com" },
  },
  MR: {
    email: "mr@himeros.com",
    password: "MR@himeros",
    user: { name: "Rahul Sharma", role: "MR", email: "mr@himeros.com" },
  },
  Doctor: {
    email: "doctor@himeros.com",
    password: "Doc@himeros",
    user: { name: "Dr. Priya Kapoor", role: "Doctor", email: "doctor@himeros.com" },
  },
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return sessionStorage.getItem("himeros_auth") === "true";
  });
  const [user, setUser] = useState<AuthUser | null>(() => {
    const stored = sessionStorage.getItem("himeros_user");
    return stored ? JSON.parse(stored) : null;
  });

  const login = useCallback((email: string, password: string, role: UserRole): boolean => {
    const creds = DEMO_CREDENTIALS[role];
    if (email === creds.email && password === creds.password) {
      setIsAuthenticated(true);
      setUser(creds.user);
      sessionStorage.setItem("himeros_auth", "true");
      sessionStorage.setItem("himeros_user", JSON.stringify(creds.user));
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    setUser(null);
    sessionStorage.removeItem("himeros_auth");
    sessionStorage.removeItem("himeros_user");
  }, []);

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export { DEMO_CREDENTIALS };
