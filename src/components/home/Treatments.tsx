"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { SectionTitle } from "@/components/shared/SectionTitle";

const treatments = [
  {
    title: "Robotic Spinal Decompression",
    description: "Advanced non-surgical treatment for herniated discs and sciatica.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "Shockwave Therapy",
    description: "Acoustic waves to treat chronic pain and promote healing.",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop",
  },
  {
    title: "Robotic Knee Decompression",
    description: "Targeted therapy for knee osteoarthritis and chronic joint pain.",
    image: "https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=2070&auto=format&fit=crop",
  }
];

export function Treatments() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="Advanced Treatment Technologies" 
          subtitle="We utilize state-of-the-art equipment and evidence-based techniques to accelerate your recovery process."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {treatments.map((treatment, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg shadow-primary/5 border border-gray-100 group flex flex-col"
            >
              <div className="relative h-60 overflow-hidden">
                <div 
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                  style={{ backgroundImage: `url('${treatment.image}')` }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-xl font-bold text-foreground mb-3">{treatment.title}</h3>
                <p className="text-gray-600 mb-6 flex-grow">{treatment.description}</p>
                <Link 
                  href="/treatments" 
                  className="inline-flex items-center text-primary font-semibold hover:text-primary/80 transition-colors group/btn"
                >
                  Learn More <ArrowRight className="ml-2 group-hover/btn:translate-x-1 transition-transform" size={18} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Link 
            href="/treatments" 
            className="inline-flex items-center justify-center bg-white border-2 border-primary text-primary px-8 py-3 rounded-full font-bold hover:bg-primary hover:text-white transition-colors"
          >
            View All Treatments
          </Link>
        </div>
      </div>
    </section>
  );
}
