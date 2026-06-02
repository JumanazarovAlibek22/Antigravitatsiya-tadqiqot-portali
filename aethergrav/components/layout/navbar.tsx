"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Rocket, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/authStore";

export function Navbar({ onMenuClick }: { onMenuClick: () => void }) {
  const pathname = usePathname();
  const { user, isAuthenticated, logout } = useAuthStore();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-black/40 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="p-2 text-gray-400 hover:text-white lg:hidden transition-colors"
          >
            <Menu className="h-6 w-6" />
          </button>
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Rocket className="h-6 w-6 text-neon-cyan" />
            <span className="text-xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-purple">
              AETHERGRAV
            </span>
          </Link>
        </div>

        <nav className="hidden lg:flex items-center gap-6">
          <NavLink href="/" active={pathname === "/"}>Bosh Sahifa</NavLink>
          <NavLink href="/maqsadlar" active={pathname === "/maqsadlar"}>Maqsadlar</NavLink>
          <NavLink href="/anomalies" active={pathname === "/anomalies"}>Anomaliyalar</NavLink>
          <NavLink href="/sandbox" active={pathname === "/sandbox"}>Sandbox</NavLink>
          <NavLink href="/database" active={pathname === "/database"}>Baza</NavLink>
          <NavLink href="/settings" active={pathname === "/settings"}>Sozlamalar</NavLink>
          {user?.role === "admin" && (
            <NavLink href="/admin" active={pathname === "/admin"}>
              <span className="text-neon-purple font-semibold">Admin</span>
            </NavLink>
          )}
        </nav>

        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <>
              <div className="hidden sm:flex items-center gap-3">
                <div className="text-right">
                  <p className="text-sm font-medium text-white leading-none">{user?.name}</p>
                  <p className="text-[10px] text-neon-cyan mt-1 leading-none uppercase tracking-widest">
                    {user?.role === "admin" ? "Admin" : "Agent"}
                  </p>
                </div>
                <div className="h-8 w-8 rounded-full border border-neon-purple/50 bg-neon-purple/10 flex items-center justify-center shadow-[0_0_10px_rgba(180,0,255,0.15)]">
                  <span className="text-xs text-neon-purple font-mono uppercase">
                    {user?.name?.substring(0, 2) || "AG"}
                  </span>
                </div>
              </div>
              <button 
                onClick={() => logout()}
                className="p-1.5 text-gray-500 hover:text-red-400 hover:bg-red-400/10 rounded-md transition-colors"
                title="Tizimdan chiqish"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <Link href="/login">
                <span className="text-xs uppercase font-semibold tracking-widest text-gray-400 hover:text-white px-3 py-1.5 cursor-pointer transition-all duration-300">
                  Kirish
                </span>
              </Link>
              <Link href="/register">
                <span className="text-xs uppercase font-semibold tracking-widest text-neon-cyan border border-neon-cyan/30 hover:border-neon-cyan bg-neon-cyan/5 hover:bg-neon-cyan/15 px-3 py-1.5 rounded-md cursor-pointer transition-all duration-300 shadow-[0_0_10px_rgba(0,243,255,0.05)] hover:shadow-[0_0_12px_rgba(0,243,255,0.15)]">
                  Ro'yxatdan o'tish
                </span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

function NavLink({
  href,
  children,
  active,
}: {
  href: string;
  children: React.ReactNode;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "text-sm font-medium transition-colors relative group",
        active ? "text-neon-cyan" : "text-gray-300 hover:text-white"
      )}
    >
      {children}
      <span
        className={cn(
          "absolute -bottom-1 left-0 h-[2px] bg-neon-cyan transition-all shadow-[0_0_8px_#00f3ff]",
          active ? "w-full" : "w-0 group-hover:w-full"
        )}
      />
    </Link>
  );
}
