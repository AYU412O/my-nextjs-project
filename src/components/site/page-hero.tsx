"use client";

import { motion } from "framer-motion";

export function PageHero({
  hindi, title, subtitle, icon,
}: { hindi?: string; title: string; subtitle?: string; icon?: React.ReactNode }) {
  return (
    <section className="relative bg-gradient-to-b from-[#fff8f0] to-[#fffdf8] pt-14 pb-10 border-b border-[#ece5d8] overflow-hidden">
      <div className="absolute inset-0 bg-sacred opacity-30 pointer-events-none" />
      <div className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-[#dce8d5] blur-3xl opacity-50" />
      <div className="relative mx-auto max-w-4xl px-4 text-center">
        {icon && (
          <div className="inline-flex h-14 w-14 rounded-2xl bg-[#dce8d5] items-center justify-center mb-4">{icon}</div>
        )}
        {hindi && <p className="font-devanagari text-base text-[#4c8c4a] mb-2">{hindi}</p>}
        <motion.h1
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          className="font-serif text-4xl sm:text-5xl text-[#2a2419] tracking-tight"
        >{title}</motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-[#5a5142] mt-3 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed"
          >{subtitle}</motion.p>
        )}
      </div>
    </section>
  );
}
