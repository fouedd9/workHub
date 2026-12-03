import { createContext, useState, useContext } from "react";
import type { ReactNode } from "react";
type AuthContextType = {
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => localStorage.getItem("isAuthenticated") === "true",
  );

  function login() {
    // Ton code
    localStorage.setItem("isAuthenticated", "true");
    return setIsAuthenticated(true);
  }

  function logout() {
    // Ton code
    localStorage.removeItem("isAuthenticated");
    return setIsAuthenticated(false);
  }

  return (
    <AuthContext value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (context === null) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
