"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({ title, subtitle, align = "center", className }: SectionHeadingProps) {
  return (
    <div className={cn("mb-16", align === "center" ? "text-center" : "text-left", className)}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="text-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block">
          {subtitle}
        </span>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tighter uppercase">
          {title}
        </h2>
        <div className={cn("h-1 bg-gold mt-6 w-24", align === "center" ? "mx-auto" : "mr-auto")} />
      </motion.div>
    </div>
  );
}
