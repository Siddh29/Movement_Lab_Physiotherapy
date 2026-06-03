"use client";

import { motion } from "framer-motion";
import { Cpu, Microscope, UserCog, ShieldCheck } from "lucide-react";
import { SectionTitle } from "@/components/shared/SectionTitle";

const features = [
  {
    icon: <Cpu className="w-8 h-8 text-primary" />,
    title: "Robotic Rehabilitation",
    description: "Advanced robotic technology for faster recovery and precise treatment."
  },
  {
    icon: <Microscope className="w-8 h-8 text-primary" />,
    title: "Evidence-Based Care",
    description: "Modern research-backed treatment protocols ensuring the highest success rate."
  },
  {
    icon: <UserCog className="w-8 h-8 text-primary" />,
    title: "Personalized Recovery Plans",
    description: "Customized programs tailored for every patient's specific needs and goals."
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-primary" />,
    title: "Conservative Treatment First",
    description: "Explore effective non-surgical options before considering surgery."
  }
];

export function WhyChooseUs() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="Why Choose Movement Lab" 
          subtitle="We combine advanced medical technology with expert care to provide the best possible rehabilitation outcomes."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-gray-100 group"
            >
              <div className="w-16 h-16 bg-accent rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
