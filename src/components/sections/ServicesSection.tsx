"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";
import { Settings, Shield, Wrench, Zap, Clock, Users } from "lucide-react";

const services = [
  {
    title: "Installation",
    description: "Expert installation of advanced elevator systems by certified engineering teams.",
    icon: Settings
  },
  {
    title: "Maintenance",
    description: "Proactive maintenance schedules to ensure zero downtime and peak performance.",
    icon: Wrench
  },
  {
    title: "AMC Contracts",
    description: "Comprehensive Annual Maintenance Contracts tailored for enterprise reliability.",
    icon: Shield
  },
  {
    title: "Modernization",
    description: "Upgrading legacy systems with smart technology and modern safety features.",
    icon: Zap
  },
  {
    title: "24/7 Support",
    description: "Round-the-clock emergency assistance and technical support services.",
    icon: Clock
  },
  {
    title: "Engineer Training",
    description: "Continuous training programs for engineers to maintain global safety standards.",
    icon: Users
  }
];

export function ServicesSection() {
  return (
    <section className="bg-graphite py-24" id="services">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="Our Services" 
          subtitle="Enterprise Solutions" 
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-8 bg-matte-black/40 border border-white/5 hover:border-gold/30 transition-all duration-300"
            >
              <div className="w-16 h-16 bg-white/5 flex items-center justify-center mb-8 group-hover:bg-gold transition-colors duration-500">
                <service.icon className="w-8 h-8 text-gold group-hover:text-matte-black transition-colors duration-500" />
              </div>
              <h3 className="text-xl font-bold text-white uppercase tracking-widest mb-4">
                {service.title}
              </h3>
              <p className="text-white/40 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
