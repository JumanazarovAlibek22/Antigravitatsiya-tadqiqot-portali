"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useAuthStore } from "@/store/authStore";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  ShieldAlert, Users, Activity, Cpu, HardDrive, 
  Terminal, ShieldCheck, RefreshCw, Zap, Server 
} from "lucide-react";

export default function AdminPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [gridOutput, setGridOutput] = useState(78);
  const [isCalibrating, setIsCalibrating] = useState(false);
  const [serverStatus, setServerStatus] = useState("Optimal");

  const [logs, setLogs] = useState([
    { id: 1, time: "23:10:04", text: "Gravity Core grid initialized at 78% capacity." },
    { id: 2, time: "23:11:15", text: "Sirius B Distortion coordinates synchronized." },
    { id: 3, time: "23:12:30", text: "Quantum Tear expansion factor: stable (0.015 G/s)." },
    { id: 4, time: "23:14:02", text: "Zustand auth middleware cache storage updated." },
  ]);

  useEffect(() => {
    setMounted(true);
    if (!isAuthenticated || user?.role !== "admin") {
      router.replace("/login");
    }
  }, [isAuthenticated, user, router]);

  if (!mounted || !isAuthenticated || user?.role !== "admin") {
    return null;
  }

  const handleCalibrate = () => {
    setIsCalibrating(true);
    setServerStatus("Kalibratsiya...");
    
    // Simulate server calibration
    setTimeout(() => {
      setGridOutput(95);
      setIsCalibrating(false);
      setServerStatus("Optimal");
      setLogs(prev => [
        { 
          id: Date.now(), 
          time: new Date().toTimeString().split(' ')[0], 
          text: "Antigravitatsiya maydoni kalibratsiyalandi! Samaradorlik: 95%." 
        },
        ...prev
      ]);
    }, 2000);
  };

  const usersList = [
    { name: "Alibek (Siz)", username: "Alibek", role: "Administrator", active: "Faol" },
    { name: "Jasur Rahimov", username: "jasur_01", role: "Tadqiqotchi", active: "Faol" },
    { name: "Lola Karimova", username: "lola_tech", role: "Laborant", active: "Oflayn" },
  ];

  return (
    <div className="flex flex-col gap-8 pb-20">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <ShieldAlert className="w-8 h-8 text-neon-purple animate-pulse" />
          <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-white tracking-widest uppercase">
            Admin Panel
          </h1>
        </div>
        <div className="flex items-center gap-2 text-sm px-3 py-1.5 rounded-full border border-neon-cyan/30 bg-neon-cyan/5 text-neon-cyan shadow-[0_0_10px_rgba(0,243,255,0.1)]">
          <Server className="w-4 h-4" />
          <span>Server: {serverStatus}</span>
        </div>
      </div>

      {/* Grid Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card glowColor="purple" className="flex flex-col p-6 gap-3">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs uppercase tracking-wider">Tizim CPU yuklanishi</span>
            <Cpu className="w-5 h-5 text-neon-purple" />
          </div>
          <span className="text-3xl font-extrabold font-mono text-white">32.4 %</span>
          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden mt-2">
            <div className="h-full bg-neon-purple" style={{ width: "32.4%" }} />
          </div>
        </Card>

        <Card glowColor="cyan" className="flex flex-col p-6 gap-3">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs uppercase tracking-wider">Kvant Rezonansi</span>
            <Activity className="w-5 h-5 text-neon-cyan" />
          </div>
          <span className="text-3xl font-extrabold font-mono text-white">{gridOutput} %</span>
          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden mt-2">
            <div className="h-full bg-neon-cyan shadow-[0_0_5px_#00f3ff]" style={{ width: `${gridOutput}%` }} />
          </div>
        </Card>

        <Card glowColor="purple" className="flex flex-col p-6 gap-3">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs uppercase tracking-wider">Faol Agentlar</span>
            <Users className="w-5 h-5 text-neon-purple" />
          </div>
          <span className="text-3xl font-extrabold font-mono text-white">3</span>
          <span className="text-xs text-gray-400">2 ta faol, 1 ta oflayn</span>
        </Card>

        <Card glowColor="cyan" className="flex flex-col p-6 gap-3">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs uppercase tracking-wider">Mass Reduction</span>
            <Zap className="w-5 h-5 text-neon-cyan" />
          </div>
          <span className="text-3xl font-extrabold font-mono text-white">2,300 kg</span>
          <span className="text-xs text-neon-cyan shadow-sm">Antigravitatsiya maydoni faol</span>
        </Card>
      </div>

      {/* Main Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side: Controls & Feed */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          
          {/* Controls Card */}
          <Card glowColor="purple" className="p-6">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-neon-purple" />
              <span>Dvigatel va Maydon Nazorati</span>
            </h3>
            <p className="text-sm text-gray-400 mb-6">
              AetherGrav generatorlarining kvant chastotalarini kalibratsiyalash hamda tebranish maydonlarini sozlash.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button 
                variant="purple" 
                onClick={handleCalibrate} 
                disabled={isCalibrating}
                className="gap-2"
              >
                <RefreshCw className={`w-4 h-4 ${isCalibrating ? 'animate-spin' : ''}`} />
                <span>generatorni kalibratsiyalash</span>
              </Button>
              <Button variant="ghost" className="text-gray-300 border border-white/10 hover:bg-white/5">
                Favqulodda to'xtatish (E-Stop)
              </Button>
            </div>
          </Card>

          {/* Terminal Logs */}
          <Card glowColor="cyan" className="p-6 flex flex-col min-h-[300px]">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Terminal className="w-5 h-5 text-neon-cyan" />
              <span>Real-Vaqt Tizim Jurnali</span>
            </h3>
            <div className="flex-1 bg-black/60 border border-white/5 rounded-lg p-4 font-mono text-xs text-gray-300 flex flex-col gap-2 overflow-y-auto max-h-[220px]">
              {logs.map((log) => (
                <div key={log.id} className="flex gap-4">
                  <span className="text-neon-cyan shrink-0">[{log.time}]</span>
                  <span className="text-gray-300">{log.text}</span>
                </div>
              ))}
            </div>
          </Card>

        </div>

        {/* Right Side: Users and Settings */}
        <div className="flex flex-col gap-8">
          
          {/* Users List */}
          <Card glowColor="purple" className="p-6">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-neon-purple" />
              <span>Tizim Agentlari</span>
            </h3>
            <div className="flex flex-col gap-4">
              {usersList.map((usr, i) => (
                <div key={i} className="flex items-center justify-between border-b border-white/5 pb-3 last:border-0 last:pb-0">
                  <div>
                    <p className="text-sm font-semibold text-white">{usr.name}</p>
                    <p className="text-xs text-gray-400">@{usr.username} • {usr.role}</p>
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full border ${
                    usr.active === 'Faol' 
                      ? 'bg-neon-cyan/10 text-neon-cyan border-neon-cyan/30' 
                      : 'bg-gray-500/10 text-gray-400 border-white/10'
                  }`}>
                    {usr.active}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          {/* Core Settings */}
          <Card glowColor="cyan" className="p-6">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <HardDrive className="w-5 h-5 text-neon-cyan" />
              <span>Tizim Resurslari</span>
            </h3>
            <div className="flex flex-col gap-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Disk xotira:</span>
                <span className="text-white font-mono">1.2 TB / 2.0 TB</span>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-neon-cyan" style={{ width: "60%" }} />
              </div>
              <div className="flex justify-between text-sm mt-2">
                <span className="text-gray-400">RAM yuklanishi:</span>
                <span className="text-white font-mono">8.4 GB / 16 GB</span>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-neon-purple" style={{ width: "52%" }} />
              </div>
            </div>
          </Card>

        </div>

      </div>
    </div>
  );
}
