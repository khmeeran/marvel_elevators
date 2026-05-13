"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";

const projects = [
  {
    title: "Grand Plaza Mall",
    location: "Mumbai",
    type: "Commercial",
    image: "/images/pexels-khezez-23432452.jpg"
  },
  {
    title: "Skyline Residences",
    location: "Bangalore",
    type: "Residential",
    image: "/images/pexels-salman-haris-513980394-16383996.jpg"
  },
  {
    title: "Apollo Medical Center",
    location: "Chennai",
    type: "Healthcare",
    image: "/images/pexels-introspectivedsgn-16026070.jpg"
  },
  {
    title: "Tech Hub Office Park",
    location: "Hyderabad",
    type: "Corporate",
    image: "/images/pexels-wolfgang-weiser-467045605-30810253.jpg"
  }
];

export function ProjectsSection() {
  return (
    <section className="bg-matte-black py-24" id="projects">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="Iconic Projects" 
          subtitle="Our Portfolio" 
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group relative h-[400px] overflow-hidden bg-graphite-light"
            >
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover img-premium"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center opacity-10 group-hover:opacity-30 transition-opacity">
                <div className="w-16 h-px bg-gold/50 mb-2" />
                <span className="text-[10px] uppercase tracking-[0.3em] text-gold">Project Visual Pending</span>
              </div>
              <div className="cinematic-overlay" />
              
              <div className="absolute bottom-0 left-0 p-8">
                <span className="text-gold text-xs font-bold uppercase tracking-widest mb-2 block">
                  {project.type}
                </span>
                <h3 className="text-3xl font-bold text-white uppercase tracking-tight group-hover:text-gold transition-colors">
                  {project.title}
                </h3>
                <p className="text-white/60 text-sm uppercase tracking-widest mt-2">
                  {project.location}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
