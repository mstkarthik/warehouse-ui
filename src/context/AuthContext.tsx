
import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

import api from "../api/axios";

export interface User {
  id: number;
  username: string;
  email: string;
  role: "ADMIN" | "AUDITOR" | "TECHNICIAN";
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = sessionStorage.getItem("user");
    return savedUser ? (JSON.parse(savedUser) as User) : null;
  });

  const [loading] = useState(false);

  const login = async (username: string, password: string) => {
    const response = await api.post("/auth/login/", {
      username,
      password,
    });

    sessionStorage.setItem("access_token", response.data.access);
    sessionStorage.setItem("refresh_token", response.data.refresh);
    sessionStorage.setItem("user", JSON.stringify(response.data.user));

    setUser(response.data.user);
  };

  const logout = () => {
    sessionStorage.clear();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// This custom hook is intentionally exported alongside AuthProvider.
// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
