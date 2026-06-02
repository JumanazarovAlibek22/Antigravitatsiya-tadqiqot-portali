"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

const experimentSchema = z.object({
  name: z.string().min(3, { message: "Tajriba nomi kamida 3 ta harfdan iborat bo'lishi kerak" }),
  gravityLevel: z.number()
    .min(-100, { message: "Tortishish kuchi kamida -100% bo'lishi kerak" })
    .max(100, { message: "Tortishish kuchi ko'pi bilan 100% bo'lishi kerak" }),
  password: z.string()
    .min(8, { message: "Parol kamida 8 ta belgidan iborat bo'lishi kerak" })
    .regex(/[^a-zA-Z0-9]/, { message: "Parolda kamida bitta maxsus belgi bo'lishi shart (@, #, !, *)" }),
});

type ExperimentFormValues = z.infer<typeof experimentSchema>;

export function ExperimentForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<ExperimentFormValues>({
    resolver: zodResolver(experimentSchema),
    defaultValues: {
      name: "",
      gravityLevel: 0,
      password: "",
    }
  });

  const onSubmit = (data: ExperimentFormValues) => {
    console.log("Muvaffaqiyatli validatsiya qilindi:", data);
    alert(`Tajriba '${data.name}' yaratildi!\nGravitatsiya darajasi: ${data.gravityLevel}%`);
    reset();
  };

  return (
    <Card glowColor="purple" className="w-full max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-white mb-6 text-center">Yangi Tajriba Yaratish</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
        
        <div className="flex flex-col gap-1.5">
          <label className="text-sm text-gray-300 font-medium">Tajriba nomi</label>
          <Input 
            {...register("name")} 
            placeholder="Masalan: Alpha-7 test" 
            glowColor="purple"
          />
          {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm text-gray-300 font-medium">Gravitatsiya darajasi (%)</label>
          <Input 
            type="number"
            {...register("gravityLevel", { valueAsNumber: true })} 
            placeholder="0" 
            glowColor="cyan"
          />
          {errors.gravityLevel && <p className="text-xs text-red-500 mt-1">{errors.gravityLevel.message}</p>}
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm text-gray-300 font-medium">Xavfsizlik paroli</label>
          <Input 
            type="password"
            {...register("password")} 
            placeholder="Maxfiy parol" 
            glowColor="purple"
          />
          {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>}
        </div>

        <Button type="submit" variant="purple" className="mt-4 w-full">
          Tajribani Boshlash
        </Button>
      </form>
    </Card>
  );
}
