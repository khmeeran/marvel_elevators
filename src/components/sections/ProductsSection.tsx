"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const products = [
  {
    title: "Passenger Elevators",
    description: "High-speed, smooth, and luxury vertical transport for residential and commercial buildings.",
    image: "/images/pexels-artbovich-7722159.jpg",
    category: "Commercial"
  },
  {
    title: "Home Lifts",
    description: "Elegant, compact, and customizable solutions for villas and luxury homes.",
    image: "/images/pexels-ana-benet-8243095.jpg",
    category: "Residential"
  },
  {
    title: "Hospital Elevators",
    description: "Spacious, germ-resistant, and priority-focused elevators for medical facilities.",
    image: "/images/pexels-mart-production-7706496.jpg",
    category: "Specialized"
  },
  {
    title: "Freight Elevators",
    description: "Heavy-duty engineering for industrial logistics and warehouse operations.",
    image: "/images/pexels-jan-van-der-wolf-11680885-31161354.jpg",
    category: "Industrial"
  },
  {
    title: "Capsule Elevators",
    description: "Panoramic glass elevators that offer breathtaking views and architectural elegance.",
    image: "/images/pexels-cheng-shi-song-427082720-34081559.jpg",
    category: "Luxury"
  },
  {
    title: "Escalators",
    description: "High-traffic mobility solutions for airports, malls, and public infrastructure.",
    image: "/images/pexels-sonic-230970541-12110408.jpg",
    category: "Infrastructure"
  }
];

export function ProductsSection() {
  return (
    <section className="bg-matte-black py-24" id="products">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="Product Showcase" 
          subtitle="Precision Engineering" 
          align="left"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative overflow-hidden bg-graphite border border-white/5 aspect-[4/5]"
            >
              {/* Image Background */}
              <div className="absolute inset-0 z-0 bg-graphite-light flex items-center justify-center">
                <img 
                  src={product.image} 
                  alt={product.title}
                  className="w-full h-full object-cover img-premium"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center opacity-20 group-hover:opacity-40 transition-opacity">
                  <div className="w-12 h-12 border border-gold/30 rounded-full mb-4 animate-pulse" />
                  <span className="text-[10px] uppercase tracking-[0.2em] text-gold">Asset Pending</span>
                </div>
                <div className="cinematic-overlay" />
              </div>

              {/* Content */}
              <div className="absolute inset-0 z-10 p-8 flex flex-col justify-end">
                <span className="text-gold text-xs font-bold uppercase tracking-[0.2em] mb-4 block opacity-0 -translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                  {product.category}
                </span>
                <h3 className="text-2xl font-bold text-white uppercase tracking-tight mb-2 group-hover:text-gold transition-colors">
                  {product.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed mb-6 opacity-0 translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                  {product.description}
                </p>
                <div className="flex items-center text-white text-xs font-bold uppercase tracking-[0.2em]">
                  View Details <ArrowUpRight className="ml-2 w-4 h-4 text-gold" />
                </div>
              </div>

              {/* Decorative Corner */}
              <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-gold/0 transition-all duration-500 group-hover:border-gold/50" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
