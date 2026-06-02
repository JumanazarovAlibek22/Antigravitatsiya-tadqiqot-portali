export interface Anomaly {
  id: string;
  name: string;
  severity: "Low" | "Medium" | "High" | "Critical";
  location: string;
  gravitationalPull: number;
  description: string;
  type: "Magnetic" | "Quantum" | "Gravitational" | "Unknown";
  discoveredAt: string;
}

const mockAnomalies: Anomaly[] = [
  { id: "A-01", name: "Sirius B Distortion", severity: "High", location: "Sector 4", gravitationalPull: 15.4, description: "Sirius B yaqinidagi kuchli gravitatsion o'zgarishlar. Yulduzning tortishish kuchi kutilmaganda oshib bormoqda.", type: "Gravitational", discoveredAt: "2024-03-12" },
  { id: "A-02", name: "Void Echo", severity: "Low", location: "Sector 9", gravitationalPull: 1.2, description: "Bo'shliqdan kelayotgan tushunarsiz aks-sadolar. Ular hududda mikroskopik qora tuynuklar mavjudligiga ishora qilishi mumkin.", type: "Unknown", discoveredAt: "2024-05-21" },
  { id: "A-03", name: "Quantum Tear", severity: "Critical", location: "Sector 1", gravitationalPull: 450.0, description: "Fazo-vaqt matosidagi ulkan yirtiq. Kvant energiyasining ulkan oqishiga sabab bo'lmoqda, kema tizimlari uchun o'ta xavfli.", type: "Quantum", discoveredAt: "2025-01-05" },
  { id: "A-04", name: "Magnetic Maelstrom", severity: "Medium", location: "Sector 7", gravitationalPull: 8.9, description: "Aylanma magnit maydonlari. Navigatsiya asboblarini ishdan chiqaradi va kompaslarga ta'sir qiladi.", type: "Magnetic", discoveredAt: "2023-11-30" },
  { id: "A-05", name: "Aetherial Ripple", severity: "Low", location: "Sector 2", gravitationalPull: 0.5, description: "Aefir muhitidagi yengil tebranish. Kelgusi kattaroq anomaliyaning xabarchisi bo'lishi mumkin.", type: "Gravitational", discoveredAt: "2025-02-18" },
  { id: "A-06", name: "Chronos Fracture", severity: "Critical", location: "Sector 5", gravitationalPull: 890.2, description: "Vaqt anomaliyasi. Atrofidagi jismlar vaqt oqimida orqaga yoki oldinga siljib qolishi mumkin.", type: "Quantum", discoveredAt: "2026-05-01" },
  { id: "A-07", name: "Nebula Pulse", severity: "Medium", location: "Sector 3", gravitationalPull: 5.5, description: "Tumanlik ichidan taralayotgan ritmik tortishish kuchi impulslari.", type: "Magnetic", discoveredAt: "2025-10-10" }
];

export async function fetchAnomalies(): Promise<Anomaly[]> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // Simulate random 500 error 30% of the time to demonstrate ErrorAlert
  if (Math.random() < 0.3) {
    throw new Error("Tarmoqda uzilish: 500 Internal Server Error. Koinot signali uzildi!");
  }

  return mockAnomalies;
}
