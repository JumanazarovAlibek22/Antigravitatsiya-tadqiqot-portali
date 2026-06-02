import { AlertTriangle, RefreshCcw } from "lucide-react";
import { Button } from "./button";
import React from "react";

interface ErrorAlertProps {
  message?: string;
  onRetry: () => void;
}

export function ErrorAlert({ message = "Tizim uzildi. API bilan xatolik.", onRetry }: ErrorAlertProps) {
  return (
    <div className="relative rounded-lg border border-[#ff0055]/50 bg-black/40 p-8 flex flex-col items-center justify-center text-center max-w-lg mx-auto overflow-hidden shadow-[0_0_20px_rgba(255,0,85,0.15)]">
      <div className="absolute inset-0 bg-[#ff0055]/5 animate-pulse pointer-events-none" />
      <AlertTriangle className="w-12 h-12 text-[#ff0055] mb-4 animate-bounce" />
      <h3 className="text-xl font-bold text-white mb-2 tracking-wider">TIZIM UZILDI</h3>
      <p className="text-gray-400 mb-6 text-sm">{message}</p>
      
      <Button 
        onClick={onRetry}
        variant="ghost" 
        className="text-[#ff0055] border border-[#ff0055]/50 hover:bg-[#ff0055]/10 hover:shadow-[0_0_10px_rgba(255,0,85,0.4)] transition-all duration-300"
      >
        <RefreshCcw className="w-4 h-4 mr-2" />
        Gravitatsion aloqani qayta tiklash
      </Button>
    </div>
  );
}
