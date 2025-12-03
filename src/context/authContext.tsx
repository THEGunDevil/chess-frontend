"use client";

import { createContext, useContext, useState, ReactNode } from "react";

const AuthContext = createContext<any>(null);

// 2. Create a Provider component
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState(null); // example state

  // const login = (userData: any) => setUser(userData);
  // const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user }}>
      {children}
    </AuthContext.Provider>
  );
}

// 3. Custom hook to use the context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
};

