"use client";

import { MessageCircle, Phone, CalendarHeart } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <motion.a
        href="https://wa.me/910000000000"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="bg-[#25D366] text-white p-3.5 rounded-full shadow-lg shadow-[#25D366]/30 flex items-center justify-center relative group"
      >
        <MessageCircle size={24} />
        <span className="absolute right-full mr-4 bg-white text-foreground px-3 py-1.5 rounded-lg text-sm font-medium shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          WhatsApp Us
        </span>
      </motion.a>
      
      <motion.a
        href="tel:+910000000000"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="bg-primary text-white p-3.5 rounded-full shadow-lg shadow-primary/30 flex items-center justify-center relative group"
      >
        <Phone size={24} />
        <span className="absolute right-full mr-4 bg-white text-foreground px-3 py-1.5 rounded-lg text-sm font-medium shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Call Now
        </span>
      </motion.a>

      <motion.div
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <Link 
          href="/contact"
          className="bg-secondary text-white p-3.5 rounded-full shadow-lg shadow-secondary/30 flex items-center justify-center relative group"
        >
          <CalendarHeart size={24} />
          <span className="absolute right-full mr-4 bg-white text-foreground px-3 py-1.5 rounded-lg text-sm font-medium shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Book Consultation
          </span>
        </Link>
      </motion.div>
    </div>
  );
}
