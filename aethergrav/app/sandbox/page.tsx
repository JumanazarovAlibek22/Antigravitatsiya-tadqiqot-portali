import { SimulatorDashboard } from "@/components/laboratory/simulator-dashboard";
import { Radar } from "lucide-react";

export default function SandboxPage() {
  return (
    <div className="flex flex-col gap-8 pb-20 pt-10">
      <div className="flex items-center gap-3 border-b border-white/10 pb-4">
        <Radar className="w-8 h-8 text-neon-purple animate-[pulse_4s_linear_infinite]" />
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-white tracking-widest">
          Laboratoriya (Simulation Sandbox)
        </h1>
      </div>
      
      <div className="flex flex-col min-h-[60vh] px-4 w-full">
        <SimulatorDashboard />
      </div>
    </div>
  );
}
