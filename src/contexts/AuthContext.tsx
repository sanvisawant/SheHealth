import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type User = {
  name: string;
  email: string;
};

type AuthContextType = {
  user: User | null;
  login: (email: string, password: string, name?: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("shehealth_user");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const login = async (email: string, _password: string) => {
    const stored = localStorage.getItem("shehealth_accounts");
    const accounts: Record<string, { name: string; password: string }> = stored ? JSON.parse(stored) : {};
    const account = accounts[email];
    if (!account || account.password !== _password) return false;
    const u = { name: account.name, email };
    setUser(u);
    localStorage.setItem("shehealth_user", JSON.stringify(u));
    return true;
  };

  const signup = async (name: string, email: string, password: string) => {
    const stored = localStorage.getItem("shehealth_accounts");
    const accounts: Record<string, { name: string; password: string }> = stored ? JSON.parse(stored) : {};
    if (accounts[email]) return false;
    accounts[email] = { name, password };
    localStorage.setItem("shehealth_accounts", JSON.stringify(accounts));
    const u = { name, email };
    setUser(u);
    localStorage.setItem("shehealth_user", JSON.stringify(u));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("shehealth_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
