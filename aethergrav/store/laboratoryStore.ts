import { create } from "zustand";
import { persist } from "zustand/middleware";
import { LabComponent } from "@/lib/data/components";

interface LaboratoryState {
  selectedComponents: LabComponent[];
  totalEnergyRequired: number;
  totalMassReduction: number;
  addComponent: (component: LabComponent) => void;
  removeComponent: (componentId: string) => void;
  clearComponents: () => void;
}

export const useLaboratoryStore = create<LaboratoryState>()(
  persist(
    (set, get) => ({
      selectedComponents: [],
      totalEnergyRequired: 0,
      totalMassReduction: 0,
      
      addComponent: (component) => {
        const { selectedComponents } = get();
        // Prevent duplicates
        if (selectedComponents.find((c) => c.id === component.id)) return;
        
        const newComponents = [...selectedComponents, component];
        const newEnergy = newComponents.reduce((sum, c) => sum + c.energyCost, 0);
        const newMassReduction = newComponents.reduce((sum, c) => sum + c.massReduction, 0);
        
        set({
          selectedComponents: newComponents,
          totalEnergyRequired: newEnergy,
          totalMassReduction: newMassReduction,
        });
      },
      
      removeComponent: (componentId) => {
        const { selectedComponents } = get();
        const newComponents = selectedComponents.filter((c) => c.id !== componentId);
        const newEnergy = newComponents.reduce((sum, c) => sum + c.energyCost, 0);
        const newMassReduction = newComponents.reduce((sum, c) => sum + c.massReduction, 0);
        
        set({
          selectedComponents: newComponents,
          totalEnergyRequired: newEnergy,
          totalMassReduction: newMassReduction,
        });
      },
      
      clearComponents: () => set({ selectedComponents: [], totalEnergyRequired: 0, totalMassReduction: 0 }),
    }),
    {
      name: "aethergrav-laboratory-storage",
    }
  )
);
