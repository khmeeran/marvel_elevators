"use client";

import React from "react";
import { motion } from "framer-motion";

interface PageHeaderProps {
  title: string;
  subtitle: string;
}

export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <section className="relative pt-40 pb-20 bg-matte-black overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-gold/5 via-transparent to-matte-black" />
        <div className="absolute top-0 right-0 w-1/2 h-full border-l border-white/5" />
      </div>
      
      <div className="container relative z-10 mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-gold uppercase tracking-[0.4em] text-xs font-bold mb-4 block">
            {subtitle}
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-white uppercase tracking-tighter leading-none">
            {title}
          </h1>
        </motion.div>
      </div>
    </section>
  );
}
