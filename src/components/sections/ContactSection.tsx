"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";
import { Button } from "../ui/Button";
import { Send, Phone, MessageSquare, MapPin } from "lucide-react";

export function ContactSection() {
  return (
    <section className="bg-matte-black py-24" id="contact">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="Get in Touch" 
          subtitle="Consultation & Quotes" 
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="p-8 bg-graphite border border-white/5">
              <Phone className="text-gold mb-4" size={32} />
              <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-2">Call Us</h4>
              <p className="text-white/40 text-sm mb-1">+1 (234) 567-890</p>
              <p className="text-white/40 text-sm">Mon - Sat: 9:00 AM - 7:00 PM</p>
            </div>
            
            <div className="p-8 bg-graphite border border-white/5">
              <MessageSquare className="text-gold mb-4" size={32} />
              <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-2">WhatsApp</h4>
              <p className="text-white/40 text-sm mb-4">Instant support for urgent inquiries.</p>
              <Button variant="outline" size="sm" className="w-full">Chat Now</Button>
            </div>
            
            <div className="p-8 bg-graphite border border-white/5">
              <MapPin className="text-gold mb-4" size={32} />
              <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-2">Office</h4>
              <p className="text-white/40 text-sm">123 Industrial Hub, Suite 500, City, State 12345</p>
            </div>
          </div>
          
          {/* Form */}
          <div className="lg:col-span-2">
            <form action="https://formsubmit.co/your-email@example.com" method="POST" className="grid grid-cols-1 md:grid-cols-2 gap-6 p-10 bg-graphite border border-white/5">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40">Full Name</label>
                <input 
                  type="text" 
                  name="name" 
                  required
                  className="w-full bg-matte-black border border-white/10 p-4 text-white focus:border-gold outline-none transition-colors"
                  placeholder="Enter your name"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40">Email Address</label>
                <input 
                  type="email" 
                  name="email" 
                  required
                  className="w-full bg-matte-black border border-white/10 p-4 text-white focus:border-gold outline-none transition-colors"
                  placeholder="Enter your email"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40">Phone Number</label>
                <input 
                  type="tel" 
                  name="phone" 
                  required
                  className="w-full bg-matte-black border border-white/10 p-4 text-white focus:border-gold outline-none transition-colors"
                  placeholder="Enter your phone"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40">Service Type</label>
                <select 
                  name="service"
                  className="w-full bg-matte-black border border-white/10 p-4 text-white focus:border-gold outline-none transition-colors appearance-none"
                >
                  <option>New Installation</option>
                  <option>Maintenance / AMC</option>
                  <option>Modernization</option>
                  <option>Repair</option>
                </select>
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40">Message</label>
                <textarea 
                  name="message" 
                  required
                  rows={5}
                  className="w-full bg-matte-black border border-white/10 p-4 text-white focus:border-gold outline-none transition-colors"
                  placeholder="How can we help you?"
                />
              </div>
              <div className="md:col-span-2">
                <Button type="submit" size="lg" className="w-full">
                  Send Inquiry <Send className="ml-2 w-4 h-4" />
                </Button>
              </div>
              
              {/* FormSubmit Config */}
              <input type="hidden" name="_subject" value="New Inquiry from Marvel Elevators" />
              <input type="hidden" name="_template" value="table" />
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
