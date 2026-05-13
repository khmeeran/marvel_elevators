"use client";

import React from "react";
import { motion } from "framer-motion";

const stats = [
  { label: "Years of Excellence", value: "25+", suffix: "" },
  { label: "Projects Completed", value: "1,200", suffix: "+" },
  { label: "Active Maintenance", value: "5,000", suffix: "+" },
  { label: "Safety Rating", value: "100", suffix: "%" },
];

export function TrustBar() {
  return (
    <section className="bg-graphite border-y border-white/5 py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold text-gold mb-2 tracking-tighter">
                {stat.value}{stat.suffix}
              </div>
              <div className="text-white/40 uppercase tracking-[0.2em] text-[10px] font-bold">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
