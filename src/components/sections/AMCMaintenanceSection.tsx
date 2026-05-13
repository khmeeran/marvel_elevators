"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";
import { Button } from "../ui/Button";
import { LayoutDashboard, Smartphone, Activity, BarChart } from "lucide-react";

export function AMCMaintenanceSection() {
  return (
    <section className="bg-graphite py-24 relative overflow-hidden" id="amc">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionHeading 
              title="Next-Gen Maintenance" 
              subtitle="The Future of Service" 
              align="left"
              className="mb-8"
            />
            <p className="text-white/60 text-lg mb-10 leading-relaxed">
              Our Annual Maintenance Contracts (AMC) are not just about fixing problems. We use real-time monitoring and predictive analytics to ensure your elevators are always moving.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-white/5 text-gold border border-white/10">
                  <LayoutDashboard size={20} />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-2">Central Dashboard</h4>
                  <p className="text-white/40 text-xs leading-relaxed">View all your assets in one unified digital interface.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-white/5 text-gold border border-white/10">
                  <Activity size={20} />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-2">Health Monitoring</h4>
                  <p className="text-white/40 text-xs leading-relaxed">Real-time vitals and performance tracking for every lift.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-white/5 text-gold border border-white/10">
                  <Smartphone size={20} />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-2">Mobile App</h4>
                  <p className="text-white/40 text-xs leading-relaxed">Track service requests and engineer status on the go.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-white/5 text-gold border border-white/10">
                  <BarChart size={20} />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-2">Predictive Reports</h4>
                  <p className="text-white/40 text-xs leading-relaxed">Advanced analytics to predict and prevent failures.</p>
                </div>
              </div>
            </div>
            
            <Button size="lg">Explore Maintenance Plans</Button>
          </div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="bg-matte-black border border-white/10 p-2 rounded-2xl shadow-2xl">
              <div className="bg-graphite rounded-xl overflow-hidden aspect-[4/3] relative p-6">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gold rounded-full" />
                    <div className="w-24 h-3 bg-white/10 rounded" />
                  </div>
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/50" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                    <div className="w-3 h-3 rounded-full bg-green-500/50" />
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="h-20 bg-white/5 border border-white/10 rounded-lg p-3">
                      <div className="w-full h-2 bg-white/10 rounded mb-4" />
                      <div className="w-1/2 h-4 bg-gold/50 rounded" />
                    </div>
                    <div className="h-20 bg-white/5 border border-white/10 rounded-lg p-3">
                      <div className="w-full h-2 bg-white/10 rounded mb-4" />
                      <div className="w-2/3 h-4 bg-white/20 rounded" />
                    </div>
                    <div className="h-20 bg-white/5 border border-white/10 rounded-lg p-3">
                      <div className="w-full h-2 bg-white/10 rounded mb-4" />
                      <div className="w-3/4 h-4 bg-white/20 rounded" />
                    </div>
                  </div>
                  <div className="h-32 bg-white/5 border border-white/10 rounded-lg p-4 relative overflow-hidden">
                    <div className="w-full h-full border-b border-white/10 absolute top-0 left-0" />
                    <motion.div 
                      animate={{ height: ["20%", "60%", "40%", "80%", "30%"] }}
                      transition={{ repeat: Infinity, duration: 4 }}
                      className="absolute bottom-0 left-4 w-4 bg-gold/30 rounded-t" 
                    />
                    <motion.div 
                      animate={{ height: ["40%", "30%", "70%", "50%", "90%"] }}
                      transition={{ repeat: Infinity, duration: 4, delay: 0.5 }}
                      className="absolute bottom-0 left-12 w-4 bg-gold/50 rounded-t" 
                    />
                    <motion.div 
                      animate={{ height: ["60%", "80%", "30%", "60%", "40%"] }}
                      transition={{ repeat: Infinity, duration: 4, delay: 1 }}
                      className="absolute bottom-0 left-20 w-4 bg-gold/20 rounded-t" 
                    />
                  </div>
                </div>
                
                <div className="absolute inset-0 bg-gradient-to-t from-graphite via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/40 text-[10px] uppercase tracking-[0.3em] font-bold">
                  Proprietary Monitoring System v2.4
                </div>
              </div>
            </div>
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-gold/10 rounded-full blur-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
