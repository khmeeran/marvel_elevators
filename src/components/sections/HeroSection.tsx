"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Button } from "../ui/Button";

export function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-matte-black">
      {/* Background Overlay / Visuals */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-matte-black/70 via-matte-black/20 to-matte-black z-10" />
        {/* Business Corporate Architecture / Luxury Office Lobby */}
        <div className="absolute inset-0 bg-[url('/images/pexels-klaus-g-2149818705-37559987.jpg')] bg-cover bg-center opacity-60 grayscale scale-105" />
        <div className="absolute inset-0 bg-matte-black/40" />
      </div>

      <div className="container relative z-20 mx-auto px-6 h-full flex flex-col justify-center">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="text-gold uppercase tracking-[0.4em] text-sm font-bold mb-6 block">
              Redefining Vertical Logistics
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-6xl md:text-8xl lg:text-9xl font-bold text-white tracking-tighter leading-none uppercase mb-8"
          >
            Engineering <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-gold-light to-gold">
              Vertical
            </span> <br />
            Mobility
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="text-white/60 text-lg md:text-xl max-w-2xl leading-relaxed mb-12 font-light"
          >
            MARVEL ELEVATORS combines cutting-edge engineering with luxury aesthetics to deliver the world's most advanced vertical transportation solutions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-6"
          >
            <Button size="lg">Request Consultation</Button>
            <Button variant="outline" size="lg">Explore Technology</Button>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
      >
        <span className="text-white/30 text-[10px] uppercase tracking-[0.5em] mb-4">Scroll to Explore</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="text-gold"
        >
          <ArrowDown size={24} />
        </motion.div>
      </motion.div>
      
      {/* Decorative Lines */}
      <div className="absolute top-0 right-0 w-1/3 h-full border-l border-white/5 pointer-events-none z-10 hidden lg:block" />
      <div className="absolute top-0 left-1/4 w-px h-full bg-white/5 pointer-events-none z-10 hidden lg:block" />
    </section>
  );
}
