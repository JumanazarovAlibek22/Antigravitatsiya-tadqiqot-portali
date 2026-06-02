"use client";

import React from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchAnomalies } from "@/lib/api/anomalies";
import { Skeleton } from "@/components/ui/skeleton";
import { ErrorAlert } from "@/components/ui/error-alert";
import { Card } from "@/components/ui/card";
import { Radar } from "lucide-react";

export default function AnomaliesPage() {
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["anomalies"],
    queryFn: fetchAnomalies,
    retry: 1, 
  });

  return (
    <div className="flex flex-col gap-8 pb-20">
      <div className="flex items-center gap-3 border-b border-white/10 pb-4">
        <Radar className="w-8 h-8 text-neon-cyan animate-[spin_4s_linear_infinite]" />
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-white tracking-widest">
          Kosmik Anomaliyalar va Xaritalar
        </h1>
      </div>

      <div className="min-h-[400px]">
        {isLoading && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="flex flex-col gap-4 border-white/5 h-48">
                <div className="flex justify-between items-start">
                  <Skeleton className="h-6 w-1/2" />
                  <Skeleton className="h-6 w-16 rounded-full" />
                </div>
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2 mb-4" />
                <div className="mt-auto">
                  <Skeleton className="h-1 w-full rounded-full" />
                </div>
              </Card>
            ))}
          </div>
        )}

        {isError && (
          <div className="mt-12">
            <ErrorAlert 
              message={(error as Error).message} 
              onRetry={() => refetch()} 
            />
          </div>
        )}

        {!isLoading && !isError && data && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.map((anomaly) => (
              <Card 
                key={anomaly.id} 
                glowColor={anomaly.severity === "Critical" ? "purple" : "cyan"}
                className="flex flex-col h-full min-h-[220px]"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-bold text-lg text-white">{anomaly.name}</h3>
                  <span className={`text-xs px-2 py-1 rounded-full border ${
                    anomaly.severity === 'Critical' ? 'bg-[#ff0055]/10 text-[#ff0055] border-[#ff0055]/30 shadow-[0_0_8px_#ff0055]' :
                    anomaly.severity === 'High' ? 'bg-orange-500/10 text-orange-400 border-orange-500/30' :
                    'bg-neon-cyan/10 text-neon-cyan border-neon-cyan/30'
                  }`}>
                    {anomaly.severity}
                  </span>
                </div>
                
                <p className="text-xs text-gray-300 mb-4 flex-1">{anomaly.description}</p>
                
                <div className="grid grid-cols-2 gap-2 text-xs mb-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-gray-500">Lokatsiya:</span>
                    <span className="text-white">{anomaly.location}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-gray-500">Turi:</span>
                    <span className="text-white">{anomaly.type}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-gray-500">Aniqlangan sana:</span>
                    <span className="text-white">{anomaly.discoveredAt}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-gray-500">Tortishuv kuchi:</span>
                    <span className="text-neon-cyan">{anomaly.gravitationalPull} G</span>
                  </div>
                </div>
                
                <div className="mt-auto h-1 w-full bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${anomaly.severity === 'Critical' ? 'bg-[#ff0055] shadow-[0_0_5px_#ff0055]' : 'bg-neon-cyan shadow-[0_0_5px_#00f3ff]'}`} 
                    style={{ width: `${Math.min(100, (anomaly.gravitationalPull / 1000) * 100)}%` }} 
                  />
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
