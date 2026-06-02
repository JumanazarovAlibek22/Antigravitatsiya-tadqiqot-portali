"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { useAuthStore } from "@/store/authStore";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Shield, Lock, User, AlertCircle, ArrowLeft } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { login, isAuthenticated } = useAuthStore();
  
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (isAuthenticated) {
      router.replace("/");
    }
  }, [isAuthenticated, router]);

  if (!mounted) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    const result = login(username, password);
    if (result.success) {
      const isAlibek = username.trim().toLowerCase() === "alibek";
      if (isAlibek) {
        router.push("/admin");
      } else {
        router.push("/");
      }
    } else {
      setError(result.error || "Login yoki parol noto'g'ri");
    }
  };

  return (
    <div className="min-h-screen bg-[#030308] text-white flex flex-col justify-center items-center p-4 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] rounded-full bg-neon-cyan/10 blur-[150px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-[-20%] right-[-20%] w-[60%] h-[60%] rounded-full bg-neon-purple/10 blur-[150px] pointer-events-none animate-pulse" />
      
      <Link href="/" className="absolute top-6 left-6 text-gray-400 hover:text-neon-cyan flex items-center gap-2 transition-colors duration-300">
        <ArrowLeft className="w-4 h-4" />
        <span>Bosh sahifaga qaytish</span>
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md z-10"
      >
        <Card glowColor="purple" className="p-8 border-white/5 bg-black/60 backdrop-blur-xl">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-full border border-neon-purple bg-neon-purple/10 flex items-center justify-center mx-auto mb-4 shadow-[0_0_15px_rgba(180,0,255,0.2)]">
              <Shield className="w-8 h-8 text-neon-purple" />
            </div>
            <h1 className="text-3xl font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-neon-purple via-white to-neon-cyan">
              KIRISH
            </h1>
            <p className="text-gray-400 text-xs mt-2 uppercase tracking-wider">
              AetherGrav maxfiy portaliga ulanish
            </p>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-red-950/40 border border-red-500/30 text-red-300 px-4 py-3 rounded-lg flex items-center gap-3 text-sm mb-6"
            >
              <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
              <span>{error}</span>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-xs text-gray-400 uppercase tracking-widest flex items-center gap-2">
                <User className="w-3.5 h-3.5 text-neon-cyan" />
                <span>Username yoki Email</span>
              </label>
              <Input
                type="text"
                placeholder="Masalan: Alibek"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                glowColor="cyan"
                required
                className="bg-white/5 border-white/10 text-white"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs text-gray-400 uppercase tracking-widest flex items-center gap-2">
                <Lock className="w-3.5 h-3.5 text-neon-purple" />
                <span>Parol</span>
              </label>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                glowColor="purple"
                required
                className="bg-white/5 border-white/10 text-white"
              />
            </div>

            <Button type="submit" variant="purple" className="w-full mt-2 py-3">
              Hisobga kirish
            </Button>
          </form>

          <div className="mt-8 text-center border-t border-white/5 pt-6 text-sm text-gray-400">
            Portalda hali hisobingiz yo'qmi?{" "}
            <Link href="/register" className="text-neon-cyan hover:underline transition-all">
              Ro'yxatdan o'ting
            </Link>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
