"use client";

import React from "react";
import { Settings, Shield, Bell, Zap, Terminal } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-8 pb-20 pt-10 max-w-4xl mx-auto w-full">
      <div className="flex items-center gap-3 border-b border-white/10 pb-4">
        <Settings className="w-8 h-8 text-gray-300" />
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-300 to-white tracking-widest">
          Tizim Sozlamalari
        </h1>
      </div>

      <div className="grid gap-6">
        {/* Simulyatsiya Sozlamalari */}
        <Card glowColor="cyan" className="flex flex-col gap-5">
          <div className="flex items-center gap-3 border-b border-white/5 pb-3">
            <Zap className="w-5 h-5 text-neon-cyan" />
            <h2 className="text-xl font-bold text-white">Simulyatsiya Dvigateli</h2>
          </div>
          
          <div className="grid gap-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-white font-medium">Kvant Hisoblash Aniqligi</h3>
                <p className="text-xs text-gray-400">Simulyatsiya natijalarini hisoblash darajasi. Yuqori aniqlik ko'proq resurs talab qiladi.</p>
              </div>
              <div className="flex bg-black/50 p-1 rounded-lg border border-white/10">
                <button className="px-3 py-1 text-xs rounded text-gray-400 hover:text-white">Standart</button>
                <button className="px-3 py-1 text-xs rounded bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/50 shadow-[0_0_8px_rgba(0,243,255,0.2)]">Yuqori (Q-Bit)</button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-white font-medium">Avto-Stabilizatsiya</h3>
                <p className="text-xs text-gray-400">Xavfli energiya sarfida tizimni avtomatik to'xtatish.</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-neon-cyan peer-checked:shadow-[0_0_8px_rgba(0,243,255,0.5)]"></div>
              </label>
            </div>
          </div>
        </Card>

        {/* Xavfsizlik Sozlamalari */}
        <Card glowColor="purple" className="flex flex-col gap-5">
          <div className="flex items-center gap-3 border-b border-white/5 pb-3">
            <Shield className="w-5 h-5 text-neon-purple" />
            <h2 className="text-xl font-bold text-white">Xavfsizlik va Ruxsatlar</h2>
          </div>
          
          <div className="grid gap-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-white font-medium">Ikki bosqichli autentifikatsiya (2FA)</h3>
                <p className="text-xs text-gray-400">Laboratoriyaga kirishda qo'shimcha biometrik tasdiq.</p>
              </div>
              <Button variant="purple" size="sm">Yoqish</Button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-white font-medium">Maxfiy hujjatlar shifrlanishi</h3>
                <p className="text-xs text-gray-400">Ma'lumotlar bazasidagi fayllarni AES-256 bilan himoyalash.</p>
              </div>
              <div className="text-emerald-400 text-sm font-medium flex items-center gap-1">
                <Shield className="w-4 h-4" /> Faol
              </div>
            </div>
          </div>
        </Card>

        {/* Xabarnomalar */}
        <Card glowColor="none" className="flex flex-col gap-5">
          <div className="flex items-center gap-3 border-b border-white/5 pb-3">
            <Bell className="w-5 h-5 text-orange-400" />
            <h2 className="text-xl font-bold text-white">Ogohlantirishlar</h2>
          </div>
          
          <div className="grid gap-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-white font-medium">Kritik Anomaliyalar</h3>
                <p className="text-xs text-gray-400">Yangi xavfli anomaliya aniqlanganda darhol xabar berish.</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500"></div>
              </label>
            </div>
          </div>
        </Card>

        {/* Dasturchi */}
        <Card glowColor="none" className="flex flex-col gap-4 border-dashed border-white/20 bg-transparent">
          <div className="flex items-center gap-3">
            <Terminal className="w-5 h-5 text-gray-500" />
            <h2 className="text-lg font-bold text-gray-400">Terminal & API</h2>
          </div>
          <p className="text-xs text-gray-500">Tashqi dasturlar bilan ishlash uchun API kalitlarini generatsiya qilish (Faqat administratorlar uchun).</p>
          <Button variant="ghost" className="w-fit text-gray-400 border border-white/10" disabled>API Kalit Yaratish</Button>
        </Card>

      </div>
    </div>
  );
}
