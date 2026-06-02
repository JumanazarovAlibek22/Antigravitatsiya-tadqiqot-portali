import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Rocket, Sparkles, Terminal, Atom as AtomIcon } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col gap-12 pb-20">
      <section className="flex flex-col items-center justify-center text-center py-20 lg:py-32">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neon-cyan/30 bg-neon-cyan/5 text-neon-cyan mb-8 text-sm shadow-[0_0_15px_rgba(0,243,255,0.1)]">
          <Sparkles className="w-4 h-4" />
          <span>Yangi AetherGrav V2.0</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan via-white to-neon-purple neon-text-cyan">
            Antigravitatsiya
          </span>
          <br />
          <span className="text-white">Tadqiqot Portali</span>
        </h1>
        <p className="text-gray-400 max-w-2xl text-lg mb-10 leading-relaxed">
          Koinot qonunlarini qayta yozish va yangi avlod dvigatellarini yaratish uchun eng ilg'or simulyator va ma'lumotlar bazasi.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/sandbox">
            <Button variant="cyan" className="gap-2">
              <Rocket className="w-4 h-4" />
              Simulyatorni Boshlash
            </Button>
          </Link>
          <Link href="/maqsadlar">
             <Button variant="purple">Maqsadlar</Button>
          </Link>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-6">
        <Card glowColor="cyan" className="flex flex-col gap-4 group hover:-translate-y-1 transition-transform">
          <div className="w-12 h-12 rounded-lg bg-neon-cyan/10 border border-neon-cyan/20 flex items-center justify-center text-neon-cyan mb-2 group-hover:scale-110 transition-transform">
            <Terminal className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white">Quantum Dvigatel</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            Maydon tebranishlari yordamida tortishish kuchini neytrallashtirishning eng yangi nazariy va amaliy usullari. Plazma barqarorligini ta'minlash va massani 99.9% gacha kamaytirish.
          </p>
          <Button variant="ghost" className="self-start mt-auto p-0 text-neon-cyan group-hover:text-white transition-colors">Batafsil →</Button>
        </Card>
        
        <Card glowColor="purple" className="flex flex-col gap-4 group hover:-translate-y-1 transition-transform">
          <div className="w-12 h-12 rounded-lg bg-neon-purple/10 border border-neon-purple/20 flex items-center justify-center text-neon-purple mb-2 group-hover:scale-110 transition-transform">
            <Rocket className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white">Fazoviy Sayohat</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            Yorug'lik tezligidan yuqori darajada harakatlanish prinsiplari va fazo-vaqt egriligini o'rganish. Taxion zarralarini boshqarish orqali yangi o'lchamlarni kashf etish.
          </p>
          <Button variant="ghost" className="self-start mt-auto p-0 text-neon-purple group-hover:text-white transition-colors">Batafsil →</Button>
        </Card>

        <Card glowColor="none" className="flex flex-col gap-4 justify-center items-center text-center bg-gradient-to-b from-white/5 to-transparent">
          <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white mb-2 animate-pulse">
            <Sparkles className="w-6 h-6 text-neon-cyan" />
          </div>
          <h3 className="text-xl font-bold text-white mb-1">Maxfiy Ruxsat</h3>
          <p className="text-xs text-gray-400 mb-4 px-4">Yangi avlod texnologiyalari va maxfiy kashfiyotlar haqida birinchilardan bo'lib biling. Tizimga ruxsat so'rash uchun emailni kiriting.</p>
          <div className="w-full flex flex-col gap-3 mt-auto">
            <Input placeholder="Email manzilingiz" glowColor="cyan" className="text-center" />
            <Button variant="cyan" className="w-full">Ruxsat so'rash</Button>
          </div>
        </Card>
      </section>

      {/* About Section */}
      <section className="mt-16 py-16 border-t border-white/10 flex flex-col md:flex-row gap-12 items-center">
        <div className="flex-1 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neon-purple/30 bg-neon-purple/5 text-neon-purple text-xs">
            <Rocket className="w-3 h-3" />
            <span>Missiyamiz</span>
          </div>
          <h2 className="text-4xl font-bold text-white">
            Gravitatsiyani <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-cyan">Yengib o'tish</span>
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            Asrlar davomida insoniyat Yerni tark etish uchun faqat reaktiv kuchdan foydalanib keldi. AetherGrav loyihasi kvant maydoni aralashuvi va aefir tebranishlari orqali massani deyarli nolga tushirish imkoniyatini taqdim etadi. Biz koinotga yo'lni osonlashtiramiz.
          </p>
          <ul className="space-y-3 mt-4 text-sm text-gray-300">
            <li className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-neon-cyan" /> Energiya sarfini 80% gacha tejash
            </li>
            <li className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-neon-cyan" /> O'ta og'ir yuklarni erkin tashish imkoniyati
            </li>
            <li className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-neon-cyan" /> Atmosfera qatlamlarida mutlaqo ovozsiz harakatlanish
            </li>
          </ul>
        </div>
        <div className="flex-1 w-full h-[400px] relative rounded-2xl overflow-hidden border border-white/10 group">
          <div className="absolute inset-0 bg-gradient-to-tr from-[#050510] to-[#101025]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neon-cyan/20 via-transparent to-transparent opacity-50 mix-blend-screen" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border-2 border-dashed border-neon-cyan/30 animate-[spin_20s_linear_infinite]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border border-neon-purple/50 animate-[spin_10s_linear_infinite_reverse]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <AtomIcon className="w-16 h-16 text-neon-cyan animate-pulse drop-shadow-[0_0_15px_rgba(0,243,255,0.8)]" />
          </div>
          <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-md border border-white/10 rounded-lg p-4 text-xs font-mono text-gray-400">
            <div className="flex justify-between items-center mb-2">
              <span className="text-neon-cyan">TIZIM HOLATI: FAOL</span>
              <span className="animate-pulse">● Rec</span>
            </div>
            <div>[LOG] Kvant rezonans: 99.8%</div>
            <div>[LOG] Aefir stabilizatsiyasi: OK</div>
            <div>[LOG] Antigravitatsion maydon kengaymoqda...</div>
          </div>
        </div>
      </section>
    </div>
  );
}
