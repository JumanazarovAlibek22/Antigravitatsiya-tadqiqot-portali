"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, Home, Compass, Activity, Database, Settings, Target, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/authStore";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const [isMobile, setIsMobile] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const menuItems = [
    { icon: Home, label: "Bosh Sahifa", href: "/" },
    { icon: Target, label: "Maqsadlar", href: "/maqsadlar" },
    { icon: Compass, label: "Kosmik Anomaliyalar", href: "/anomalies" },
    { icon: Activity, label: "Simulyator", href: "/sandbox" },
    { icon: Database, label: "Ma'lumotlar Bazasi", href: "/database" },
    { icon: Settings, label: "Sozlamalar", href: "/settings" },
  ];

  const { user } = useAuthStore();

  if (user?.role === "admin") {
    menuItems.push({ icon: ShieldAlert, label: "Admin Panel", href: "/admin" });
  }

  const sidebarVariants = {
    open: { x: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 300, damping: 30 } },
    closed: { x: "-100%", opacity: 0, transition: { type: "spring" as const, stiffness: 300, damping: 30 } }
  };

  const showSidebar = !isMobile || isOpen;

  return (
    <>
      <AnimatePresence>
        {isOpen && isMobile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showSidebar && (
          <motion.aside
            initial={isMobile ? "closed" : false}
            animate="open"
            exit="closed"
            variants={sidebarVariants}
            className={cn(
              "fixed top-0 left-0 z-50 h-full w-64 border-r border-white/10 bg-[#050510]/95 backdrop-blur-xl flex flex-col",
              "lg:relative lg:translate-x-0 lg:z-auto"
            )}
          >
            <div className="flex h-16 shrink-0 items-center justify-between px-4 lg:hidden border-b border-white/10">
              <span className="text-lg font-bold text-neon-purple tracking-widest">MENU</span>
              <button onClick={onClose} className="p-2 text-gray-400 hover:text-white transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="py-8 px-4 flex-1 flex flex-col gap-1 overflow-y-auto">
              {menuItems.map((item, idx) => (
                <SidebarItem
                  key={idx}
                  icon={item.icon}
                  label={item.label}
                  href={item.href}
                  active={pathname === item.href}
                  onClick={isMobile ? onClose : undefined}
                />
              ))}
            </div>

            <div className="p-4 border-t border-white/10 shrink-0">
              <div className="rounded-lg bg-gradient-to-br from-neon-cyan/10 to-neon-purple/10 border border-white/5 p-4 text-center">
                <p className="text-xs text-gray-400 mb-2">Tizim holati</p>
                <div className="flex items-center justify-center gap-2 text-sm text-neon-cyan">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-cyan opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-cyan"></span>
                  </span>
                  Optimal
                </div>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}

function SidebarItem({
  icon: Icon,
  label,
  href,
  active,
  onClick,
}: {
  icon: React.ElementType;
  label: string;
  href: string;
  active: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all",
        active
          ? "bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/30 shadow-[0_0_10px_rgba(0,243,255,0.1)]"
          : "text-gray-400 hover:bg-white/5 hover:text-white border border-transparent"
      )}
    >
      <Icon className="h-5 w-5 shrink-0" />
      {label}
    </Link>
  );
}
