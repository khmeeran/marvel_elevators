"use client";

import React from "react";
import Link from "next/link";
import { MessageCircle, Send, Camera, User, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-matte-black border-t border-white/10 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gold flex items-center justify-center font-bold text-matte-black">
                M
              </div>
              <span className="text-xl font-bold tracking-tighter text-white">
                MARVEL <span className="font-light text-gold">ELEVATORS</span>
              </span>
            </Link>
            <p className="text-white/50 leading-relaxed">
              Engineering vertical mobility for the modern world. Premium elevator solutions with a focus on safety, luxury, and technology.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-white/40 hover:text-gold transition-colors">
                <MessageCircle size={20} />
              </Link>
              <Link href="#" className="text-white/40 hover:text-gold transition-colors">
                <Send size={20} />
              </Link>
              <Link href="#" className="text-white/40 hover:text-gold transition-colors">
                <Camera size={20} />
              </Link>
              <Link href="#" className="text-white/40 hover:text-gold transition-colors">
                <User size={20} />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Navigation</h4>
            <ul className="space-y-4">
              {["Home", "About", "Products", "Services", "Projects", "Technology"].map((link) => (
                <li key={link}>
                  <Link href={`/${link.toLowerCase()}`} className="text-white/50 hover:text-gold transition-colors text-sm">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Services</h4>
            <ul className="space-y-4">
              {["Installation", "Maintenance", "AMC Contracts", "Modernization", "Repairs", "Emergency Support"].map((service) => (
                <li key={service}>
                  <Link href="/services" className="text-white/50 hover:text-gold transition-colors text-sm">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-white/50 text-sm">
                <MapPin size={18} className="text-gold shrink-0" />
                <span>123 Industrial Hub, Engineering District, Suite 500, City, State 12345</span>
              </li>
              <li className="flex items-center space-x-3 text-white/50 text-sm">
                <Phone size={18} className="text-gold shrink-0" />
                <span>+1 (234) 567-890</span>
              </li>
              <li className="flex items-center space-x-3 text-white/50 text-sm">
                <Mail size={18} className="text-gold shrink-0" />
                <span>contact@marvelelevators.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-white/30 text-xs uppercase tracking-widest">
            © 2026 MARVEL ELEVATORS. ALL RIGHTS RESERVED.
          </p>
          <div className="flex space-x-8">
            <Link href="#" className="text-white/30 hover:text-white transition-colors text-xs uppercase tracking-widest">Privacy Policy</Link>
            <Link href="#" className="text-white/30 hover:text-white transition-colors text-xs uppercase tracking-widest">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
