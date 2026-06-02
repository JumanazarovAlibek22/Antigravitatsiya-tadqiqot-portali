import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  role: "user" | "admin";
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (usernameOrEmail: string, password: string) => { success: boolean; error?: string };
  registerAction: (name: string, username: string, email: string, password: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: (usernameOrEmail, password) => {
        if (!usernameOrEmail || !password) {
          return { success: false, error: "Barcha maydonlarni to'ldiring" };
        }
        
        // Admin account check
        const normalizedInput = usernameOrEmail.trim().toLowerCase();
        if (
          (normalizedInput === "alibek" || normalizedInput === "alibek@example.com") &&
          password === "22042012"
        ) {
          const adminUser: User = {
            id: "admin_01",
            name: "Alibek",
            username: "Alibek",
            email: "alibek@example.com",
            role: "admin",
          };
          set({ user: adminUser, isAuthenticated: true });
          return { success: true };
        }
        
        // General user authentication mock
        const mockUser: User = {
          id: "user_" + Math.random().toString(36).substring(2, 9),
          name: usernameOrEmail.split("@")[0],
          username: usernameOrEmail,
          email: usernameOrEmail.includes("@") ? usernameOrEmail : `${usernameOrEmail}@example.com`,
          role: "user",
        };
        
        set({ user: mockUser, isAuthenticated: true });
        return { success: true };
      },
      
      registerAction: (name, username, email, password) => {
        const isUserAdmin = username.trim().toLowerCase() === "alibek";
        const newUser: User = {
          id: "user_" + Math.random().toString(36).substring(2, 9),
          name,
          username,
          email,
          role: isUserAdmin ? "admin" : "user",
        };
        set({ user: newUser, isAuthenticated: true });
      },
      
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    {
      name: "aethergrav-auth-storage",
    }
  )
);
