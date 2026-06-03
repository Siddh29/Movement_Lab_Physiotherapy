"use client";

import { motion } from "framer-motion";
import { Stethoscope, AlertTriangle, Search, Activity, Dumbbell, ArrowRight } from "lucide-react";
import { SectionTitle } from "@/components/shared/SectionTitle";
import Link from "next/link";

const reasons = [
  {
    icon: <AlertTriangle size={32} />,
    title: "Persistent Pain",
    description: "When multiple treatments have failed to provide lasting relief, and your pain is affecting your daily quality of life and sleep.",
    color: "bg-red-50 text-red-600 border-red-100"
  },
  {
    icon: <Stethoscope size={32} />,
    title: "Need a Second Opinion?",
    description: "If you've been advised surgery and want to explore conservative, non-surgical options first. We specialize in avoiding unnecessary procedures.",
    color: "bg-blue-50 text-blue-600 border-blue-100"
  },
  {
    icon: <Search size={32} />,
    title: "Research-Based Treatment",
    description: "For patients seeking evidence-driven rehabilitation instead of generic treatments. We use protocols proven by clinical trials.",
    color: "bg-purple-50 text-purple-600 border-purple-100"
  },
  {
    icon: <Activity size={32} />,
    title: "Post-Surgery Recovery",
    description: "Structured, supervised rehabilitation for faster, safer recovery after orthopedic or neurological surgeries.",
    color: "bg-green-50 text-green-600 border-green-100"
  },
  {
    icon: <Dumbbell size={32} />,
    title: "Sports Injury Recovery",
    description: "Return safely to your sport and active lifestyle with specialized sports rehabilitation and performance enhancement.",
    color: "bg-orange-50 text-orange-600 border-orange-100"
  }
];

export default function WhenToConsult() {
  return (
    <div className="bg-white py-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="When To Consult Us" 
          subtitle="Don't ignore your pain. Early intervention and expert guidance can prevent chronic issues and accelerate your healing."
        />

        <div className="max-w-4xl mx-auto space-y-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white p-6 md:p-8 rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition-all flex flex-col md:flex-row gap-6 items-start"
            >
              <div className={`p-4 rounded-2xl ${reason.color} border shrink-0 group-hover:scale-110 transition-transform`}>
                {reason.icon}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-3">{reason.title}</h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-accent rounded-3xl p-10 max-w-4xl mx-auto shadow-inner border border-gray-200 relative overflow-hidden">
            <div className="absolute inset-0 bg-primary/5"></div>
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4 relative z-10">
              Not sure if physiotherapy is right for you?
            </h3>
            <p className="text-gray-600 text-lg mb-8 relative z-10 max-w-2xl mx-auto">
              Schedule a preliminary consultation. We'll assess your condition and provide an honest recommendation on the best course of action.
            </p>
            <Link 
              href="/contact"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full font-bold transition-all shadow-lg shadow-primary/30 text-lg relative z-10"
            >
              Book an Assessment <ArrowRight size={20} />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
