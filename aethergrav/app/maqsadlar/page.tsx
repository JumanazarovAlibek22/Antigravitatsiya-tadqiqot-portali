"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import {
  Target,
  Rocket,
  Atom,
  Globe,
  Zap,
  Star,
  CheckCircle2,
  Clock,
  TrendingUp,
} from "lucide-react";
import { Card } from "@/components/ui/card";

interface Goal {
  id: string;
  icon: React.ElementType;
  title: string;
  description: string;
  progress: number;
  status: "Amalga oshirildi" | "Jarayonda" | "Rejalashtirilgan";
  deadline: string;
  color: "cyan" | "purple" | "none";
}

const goals: Goal[] = [
  {
    id: "goal-01",
    icon: Atom,
    title: "Kvant Antigravitatsiya Nazariyasi",
    description:
      "Kvant mexanikasi asosida tortishish kuchini neytrallashtirishning yangi nazariy modelini ishlab chiqish va matematik formulasini tasdiqlashtirish.",
    progress: 78,
    status: "Jarayonda",
    deadline: "2025 Q4",
    color: "cyan",
  },
  {
    id: "goal-02",
    icon: Zap,
    title: "Energiya Samaradorligini 300% Oshirish",
    description:
      "Mavjud prototip dvigatellarining energiya sarfini kamaytirish va quvvat chiqishini uch baravar oshirish orqali amaliy ishlatish uchun yaroqli holga keltirish.",
    progress: 45,
    status: "Jarayonda",
    deadline: "2026 Q2",
    color: "purple",
  },
  {
    id: "goal-03",
    icon: Globe,
    title: "Xalqaro Tadqiqot Hamkorlik Tarmog'i",
    description:
      "Dunyoning 20 ta yetakchi ilmiy markazi bilan rasmiy hamkorlik shartnomalarini tuzish va birgalikdagi tajriba o'tkazish platformasini yaratish.",
    progress: 60,
    status: "Jarayonda",
    deadline: "2026 Q1",
    color: "cyan",
  },
  {
    id: "goal-04",
    icon: Rocket,
    title: "Birinchi Prototip Uchish Sinovlari",
    description:
      "Laboratoriya sharoitida yaratilgan antigravitatsiya modulini haqiqiy uchish sinovlaridan o'tkazish va natijalarni xalqaro jamoatchilika e'lon qilish.",
    progress: 12,
    status: "Rejalashtirilgan",
    deadline: "2027 Q1",
    color: "none",
  },
  {
    id: "goal-05",
    icon: Star,
    title: "Ochiq Ilmiy Ma'lumotlar Bazasi",
    description:
      "Barcha tadqiqot natijalari, eksperiment ma'lumotlari va simulyatsiya kodlarini jamoatchilik uchun ochiq holda nashr etuvchi platforma yaratish.",
    progress: 100,
    status: "Amalga oshirildi",
    deadline: "2024 Q3",
    color: "cyan",
  },
  {
    id: "goal-06",
    icon: TrendingUp,
    title: "Sun'iy Intellekt bilan Simulyatsiya",
    description:
      "Koinotdagi gravitatsion anomaliyalarni bashorat qilish va antigravitatsiya tizimlarini optimallashtirishda AI/ML algoritmlarini qo'llash.",
    progress: 33,
    status: "Jarayonda",
    deadline: "2026 Q3",
    color: "purple",
  },
];

const statusConfig = {
  "Amalga oshirildi": {
    bg: "bg-emerald-500/10",
    text: "text-emerald-400",
    border: "border-emerald-500/30",
    icon: CheckCircle2,
    glow: "shadow-[0_0_8px_rgba(52,211,153,0.4)]",
  },
  Jarayonda: {
    bg: "bg-neon-cyan/10",
    text: "text-neon-cyan",
    border: "border-neon-cyan/30",
    icon: Clock,
    glow: "shadow-[0_0_8px_rgba(0,243,255,0.3)]",
  },
  Rejalashtirilgan: {
    bg: "bg-gray-500/10",
    text: "text-gray-400",
    border: "border-gray-500/30",
    icon: Target,
    glow: "",
  },
};

const stats = [
  { label: "Faol Maqsadlar", value: "6", color: "text-neon-cyan" },
  { label: "Amalga Oshirilgan", value: "1", color: "text-emerald-400" },
  { label: "Umumiy Progress", value: "55%", color: "text-neon-purple" },
  { label: "Hamkorlar", value: "12+", color: "text-orange-400" },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function MaqsadlarPage() {
  return (
    <div className="flex flex-col gap-10 pb-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-3 border-b border-white/10 pb-4"
      >
        <Target className="w-8 h-8 text-neon-purple animate-pulse" />
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-purple via-white to-neon-cyan tracking-widest">
          Tadqiqot Maqsadlari
        </h1>
      </motion.div>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="text-gray-400 max-w-3xl text-base leading-relaxed -mt-4"
      >
        AetherGrav tadqiqot portalining strategik maqsadlari — antigravitatsiya
        texnologiyasini ilmiy asoslashdan tortib, amaliy sinovlargacha bo'lgan
        yo'l xaritasi. Har bir maqsad aniq muddat va progress ko'rsatkichlari
        bilan belgilangan.
      </motion.p>

      {/* Stats */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            variants={itemVariants}
            className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-4 text-center hover:border-white/20 transition-colors"
          >
            <div className={`text-3xl font-extrabold mb-1 ${stat.color}`}>
              {stat.value}
            </div>
            <div className="text-xs text-gray-500">{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* Goals Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid md:grid-cols-2 gap-6"
      >
        {goals.map((goal) => {
          const StatusIcon = statusConfig[goal.status].icon;
          const IconComponent = goal.icon;

          return (
            <motion.div key={goal.id} variants={itemVariants}>
              <Card
                glowColor={goal.color}
                className="flex flex-col gap-4 h-full"
              >
                {/* Card Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 ${
                        goal.color === "cyan"
                          ? "bg-neon-cyan/10 border border-neon-cyan/20 text-neon-cyan"
                          : goal.color === "purple"
                          ? "bg-neon-purple/10 border border-neon-purple/20 text-neon-purple"
                          : "bg-white/5 border border-white/10 text-gray-400"
                      }`}
                    >
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-white leading-snug">
                      {goal.title}
                    </h3>
                  </div>

                  {/* Status Badge */}
                  <span
                    className={`shrink-0 text-xs px-2 py-1 rounded-full border flex items-center gap-1 ${statusConfig[goal.status].bg} ${statusConfig[goal.status].text} ${statusConfig[goal.status].border} ${statusConfig[goal.status].glow}`}
                  >
                    <StatusIcon className="w-3 h-3" />
                    {goal.status}
                  </span>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-400 leading-relaxed flex-1">
                  {goal.description}
                </p>

                {/* Footer */}
                <div className="mt-auto flex flex-col gap-2">
                  <div className="flex justify-between items-center text-xs text-gray-500 mb-1">
                    <span>Progress</span>
                    <span className="font-mono text-white">
                      {goal.progress}%
                    </span>
                  </div>
                  {/* Progress Bar */}
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full ${
                        goal.status === "Amalga oshirildi"
                          ? "bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.6)]"
                          : goal.color === "purple"
                          ? "bg-neon-purple shadow-[0_0_6px_#a855f7]"
                          : "bg-neon-cyan shadow-[0_0_6px_#00f3ff]"
                      }`}
                      initial={{ width: 0 }}
                      animate={{ width: `${goal.progress}%` }}
                      transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
                    />
                  </div>
                  {/* Deadline */}
                  <div className="flex items-center gap-1.5 text-xs text-gray-600 mt-1">
                    <Clock className="w-3 h-3" />
                    <span>Muddat: {goal.deadline}</span>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
