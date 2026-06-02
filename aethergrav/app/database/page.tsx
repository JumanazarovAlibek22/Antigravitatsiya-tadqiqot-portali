"use client";

import React, { useState } from "react";
import { Database, Search, FileText, Download, Lock, Unlock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const databaseFiles = [
  { id: "DOC-8472", name: "Sirius B anomaliyasi tahlili", type: "PDF", size: "12.4 MB", status: "Ochiq", date: "2026-05-12" },
  { id: "DOC-9911", name: "Taxion zarrachalari spektral xaritasi", type: "DATA", size: "1.2 GB", status: "Maxfiy", date: "2026-04-30" },
  { id: "DOC-3320", name: "Kvant dvigateli termodinamikasi", type: "XLSX", size: "45.1 MB", status: "Ochiq", date: "2026-03-15" },
  { id: "DOC-1002", name: "Aefir muhitidagi rezonans dalillari", type: "PDF", size: "8.9 MB", status: "Maxfiy", date: "2026-02-28" },
  { id: "DOC-5544", name: "Qora tuynuk gravitatsion to'lqinlari", type: "ZIP", size: "4.5 GB", status: "O'ta Maxfiy", date: "2026-01-10" },
  { id: "DOC-7731", name: "Plazma stabilizatori qo'llanmasi", type: "PDF", size: "3.2 MB", status: "Ochiq", date: "2025-11-22" },
];

export default function DatabasePage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredFiles = databaseFiles.filter(file => 
    file.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    file.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-8 pb-20 pt-10">
      <div className="flex items-center gap-3 border-b border-white/10 pb-4">
        <Database className="w-8 h-8 text-neon-cyan" />
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-white tracking-widest">
          Markaziy Ma'lumotlar Bazasi
        </h1>
      </div>

      <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white/5 p-4 rounded-xl border border-white/10">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <Input 
            placeholder="Hujjat ID yoki nomini qidiring..." 
            className="pl-9 bg-black/40 border-white/10 text-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="text-sm text-gray-400">
          Jami hujjatlar: <span className="text-neon-cyan font-bold">{databaseFiles.length}</span> ta
        </div>
      </div>

      <div className="grid gap-4">
        {filteredFiles.map(file => (
          <Card key={file.id} glowColor="none" className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 bg-black/40 hover:bg-white/5 transition-colors group">
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                file.type === 'PDF' ? 'bg-red-500/10 text-red-400' :
                file.type === 'DATA' ? 'bg-neon-cyan/10 text-neon-cyan' :
                file.type === 'ZIP' ? 'bg-yellow-500/10 text-yellow-400' :
                'bg-emerald-500/10 text-emerald-400'
              }`}>
                <FileText className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-white font-medium group-hover:text-neon-cyan transition-colors">{file.name}</span>
                <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                  <span className="font-mono">{file.id}</span>
                  <span>&bull;</span>
                  <span>{file.size}</span>
                  <span>&bull;</span>
                  <span>{file.date}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 md:ml-auto">
              <span className={`text-xs px-2 py-1 rounded-full border flex items-center gap-1.5 ${
                file.status === 'Ochiq' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' :
                file.status === 'Maxfiy' ? 'bg-orange-500/10 text-orange-400 border-orange-500/30' :
                'bg-red-500/10 text-red-400 border-red-500/30 shadow-[0_0_8px_rgba(239,68,68,0.3)]'
              }`}>
                {file.status === 'Ochiq' ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                {file.status}
              </span>

              <Button 
                variant="ghost" 
                size="sm" 
                className="text-gray-400 hover:text-neon-cyan hover:bg-neon-cyan/10"
                disabled={file.status !== 'Ochiq'}
              >
                <Download className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        ))}
        {filteredFiles.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            Kiritilgan so'rov bo'yicha hujjat topilmadi.
          </div>
        )}
      </div>
    </div>
  );
}
