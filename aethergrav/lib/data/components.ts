export type ComponentType = "Kvant" | "Elektromagnetik" | "Gipotetik";

export interface LabComponent {
  id: string;
  name: string;
  type: ComponentType;
  energyCost: number; // e.g. 500 (watts/units)
  massReduction: number; // e.g. 10 (kg/units)
  description: string;
}

export const labComponents: LabComponent[] = [
  {
    id: "comp_01",
    name: "Magnit maydon kuchaytirgichi",
    type: "Elektromagnetik",
    energyCost: 1500,
    massReduction: 250,
    description: "Atrof-muhitdagi magnit maydonlarini rezonans qilib, tortishish kuchini qisman neytrallashtiradi.",
  },
  {
    id: "comp_02",
    name: "Taxion yadrosi",
    type: "Gipotetik",
    energyCost: 5000,
    massReduction: 2000,
    description: "Yorug'likdan tez harakatlanuvchi zarrachalar asosidagi antigravitatsion ta'sir.",
  },
  {
    id: "comp_03",
    name: "Plazma stabilizatori",
    type: "Kvant",
    energyCost: 800,
    massReduction: 50,
    description: "Kvant plazma tebranishlarini barqaror ushlab turuvchi qurilma.",
  },
];

export function filterComponents(query: string, typeFilter: ComponentType | "Barchasi" = "Barchasi"): LabComponent[] {
  return labComponents.filter((comp) => {
    const matchesQuery = comp.name.toLowerCase().includes(query.toLowerCase());
    const matchesType = typeFilter === "Barchasi" || comp.type === typeFilter;
    return matchesQuery && matchesType;
  });
}
