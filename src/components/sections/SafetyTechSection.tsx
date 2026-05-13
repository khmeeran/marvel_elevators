"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";

const features = [
  {
    title: "ARD (Automatic Rescue Device)",
    description: "In case of power failure, the elevator automatically moves to the nearest floor and opens the doors.",
    detail: "Next-gen battery backup systems with 100% reliability."
  },
  {
    title: "Infrared Door Sensors",
    description: "Multi-beam light curtains ensure maximum safety during entry and exit.",
    detail: "Detects even the smallest obstacles instantly."
  },
  {
    title: "Overload Protection",
    description: "Advanced weight sensors prevent the elevator from operating beyond its safe capacity.",
    detail: "Digital feedback systems for precise monitoring."
  },
  {
    title: "Emergency Communication",
    description: "One-touch direct line to our 24/7 command center for immediate assistance.",
    detail: "Satellite-linked communication for extreme reliability."
  }
];

export function SafetyTechSection() {
  return (
    <section className="bg-matte-black py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading 
          title="Safety & Technology" 
          subtitle="Precision & Protection" 
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-12">
              {features.map((feature, index) => (
                <div key={feature.title} className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold flex items-center justify-center text-gold font-bold text-sm">
                      {index + 1}
                    </div>
                    {index !== features.length - 1 && (
                      <div className="w-px h-full bg-gold/20 mt-4" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white uppercase tracking-wider mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-white/60 mb-2 leading-relaxed">
                      {feature.description}
                    </p>
                    <p className="text-gold/80 text-xs font-medium uppercase tracking-[0.1em]">
                      {feature.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative hidden lg:block"
          >
            {/* Visual representation of a high-tech elevator system */}
            <div className="aspect-square bg-graphite border border-white/5 p-12 flex items-center justify-center">
              <div className="w-full h-full border border-gold/20 relative flex items-center justify-center">
                <div className="w-1/2 h-3/4 bg-matte-black border-2 border-gold/40 relative">
                  <motion.div 
                    animate={{ y: [-40, 40, -40] }}
                    transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
                    className="absolute top-1/2 left-0 right-0 h-1 bg-gold/80 shadow-[0_0_15px_rgba(212,175,55,0.8)]" 
                  />
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gold/20" />
                  <div className="p-4">
                    <div className="w-full h-8 bg-white/5 mb-4 animate-pulse" />
                    <div className="w-2/3 h-4 bg-white/5 mb-2" />
                    <div className="w-full h-4 bg-white/5 mb-2" />
                  </div>
                </div>
                {/* HUD Elements */}
                <div className="absolute top-4 right-4 text-[10px] text-gold/60 font-mono">
                  SYS_STATUS: OPTIMAL<br />
                  LOAD_BAL: ACTIVE<br />
                  POS: 42.4F
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
