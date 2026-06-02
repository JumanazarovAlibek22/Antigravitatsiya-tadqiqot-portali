"use client";

import React from "react";
import { useLaboratoryStore } from "@/store/laboratoryStore";
import { labComponents, LabComponent } from "@/lib/data/components";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Minus, Zap, Weight, Cpu } from "lucide-react";
import { ExperimentForm } from "./experiment-form";

export function SimulatorDashboard() {
  const { 
    selectedComponents, 
    addComponent, 
    removeComponent, 
    totalEnergyRequired, 
    totalMassReduction,
    clearComponents
  } = useLaboratoryStore();

  const isSelected = (id: string) => selectedComponents.some(c => c.id === id);

  return (
    <div className="grid lg:grid-cols-3 gap-8 w-full max-w-7xl mx-auto">
      {/* Chap ustun: Komponentlar kutubxonasi */}
      <div className="lg:col-span-2 flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Cpu className="w-6 h-6 text-neon-cyan" />
            Komponentlar Kutubxonasi
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-4">
          {labComponents.map((comp) => (
            <Card 
              key={comp.id} 
              glowColor={isSelected(comp.id) ? "cyan" : "none"}
              className={`flex flex-col gap-3 transition-all ${isSelected(comp.id) ? 'border-neon-cyan/50 bg-neon-cyan/5' : ''}`}
            >
              <div className="flex justify-between items-start">
                <h3 className="font-bold text-white text-lg leading-tight">{comp.name}</h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full border border-white/20 text-gray-300 uppercase tracking-wider bg-white/5">
                  {comp.type}
                </span>
              </div>
              <p className="text-sm text-gray-400 flex-1">{comp.description}</p>
              
              <div className="grid grid-cols-2 gap-2 mt-2 pt-3 border-t border-white/10">
                <div className="flex flex-col">
                  <span className="text-[10px] text-gray-500 uppercase">Energiya</span>
                  <span className="text-sm font-mono text-orange-400 flex items-center gap-1">
                    <Zap className="w-3 h-3" /> {comp.energyCost} W
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-gray-500 uppercase">Tortishish</span>
                  <span className="text-sm font-mono text-neon-cyan flex items-center gap-1">
                    <Weight className="w-3 h-3" /> -{comp.massReduction} G
                  </span>
                </div>
              </div>

              <div className="mt-2">
                {isSelected(comp.id) ? (
                  <Button 
                    variant="ghost" 
                    className="w-full text-red-400 hover:text-red-300 hover:bg-red-500/10 border border-red-500/20"
                    onClick={() => removeComponent(comp.id)}
                  >
                    <Minus className="w-4 h-4 mr-2" /> Olib tashlash
                  </Button>
                ) : (
                  <Button 
                    variant="cyan" 
                    className="w-full"
                    onClick={() => addComponent(comp)}
                  >
                    <Plus className="w-4 h-4 mr-2" /> Tizimga qo'shish
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* O'ng ustun: Simulyatsiya holati */}
      <div className="flex flex-col gap-6">
        <Card glowColor="purple" className="flex flex-col gap-4 sticky top-24">
          <h2 className="text-xl font-bold text-white border-b border-white/10 pb-3">Tizim Ko'rsatkichlari</h2>
          
          <div className="flex flex-col gap-4">
            <div className="bg-black/40 rounded-lg p-4 border border-white/5">
              <div className="text-sm text-gray-400 mb-1 flex items-center justify-between">
                <span>Jami Energiya Sarfi</span>
                <Zap className="w-4 h-4 text-orange-400" />
              </div>
              <div className="text-3xl font-mono text-orange-400">{totalEnergyRequired} <span className="text-sm text-gray-500">W</span></div>
            </div>

            <div className="bg-black/40 rounded-lg p-4 border border-white/5">
              <div className="text-sm text-gray-400 mb-1 flex items-center justify-between">
                <span>Antigravitatsion Kuch</span>
                <Weight className="w-4 h-4 text-neon-cyan" />
              </div>
              <div className="text-3xl font-mono text-neon-cyan">{totalMassReduction} <span className="text-sm text-gray-500">G</span></div>
            </div>

            <div className="mt-2">
              <div className="text-xs text-gray-500 mb-2 flex justify-between">
                <span>Tizim Barqarorligi</span>
                <span className={totalEnergyRequired > 6000 ? "text-red-400" : "text-emerald-400"}>
                  {totalEnergyRequired > 6000 ? "Xavfli" : "Optimal"}
                </span>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-500 ${totalEnergyRequired > 6000 ? "bg-red-500" : "bg-emerald-500"}`}
                  style={{ width: `${Math.min(100, (totalEnergyRequired / 8000) * 100)}%` }}
                />
              </div>
            </div>
          </div>

          {selectedComponents.length > 0 && (
            <div className="mt-4 pt-4 border-t border-white/10">
              <h3 className="text-sm text-gray-300 font-medium mb-3">Tanlangan Komponentlar ({selectedComponents.length})</h3>
              <div className="flex flex-col gap-2 mb-4 max-h-[150px] overflow-y-auto pr-2 custom-scrollbar">
                {selectedComponents.map(c => (
                  <div key={c.id} className="flex justify-between items-center text-xs bg-white/5 p-2 rounded">
                    <span className="text-white truncate pr-2">{c.name}</span>
                    <button onClick={() => removeComponent(c.id)} className="text-gray-500 hover:text-red-400 shrink-0">
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
              <Button variant="ghost" className="w-full text-xs text-gray-400 hover:text-white" onClick={clearComponents}>
                Barchasini tozalash
              </Button>
            </div>
          )}

          <div className="mt-4 pt-4 border-t border-white/10">
            <ExperimentForm />
          </div>
        </Card>
      </div>
    </div>
  );
}

// X icon for the list
function X({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}
