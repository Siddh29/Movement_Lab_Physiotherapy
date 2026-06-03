"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { 
  ActivitySquare, 
  Bone, 
  PersonStanding, 
  Activity,
  Dumbbell,
  Stethoscope,
  HeartPulse,
  Brain,
  Syringe,
  Crosshair,
  TimerReset,
  BicepsFlexed
} from "lucide-react";

const conditions = [
  { name: "Back Pain", icon: <PersonStanding /> },
  { name: "Neck Pain", icon: <ActivitySquare /> },
  { name: "Knee Pain", icon: <Bone /> },
  { name: "Sciatica", icon: <Activity /> },
  { name: "Frozen Shoulder", icon: <Crosshair /> },
  { name: "Sports Injuries", icon: <Dumbbell /> },
  { name: "Post Surgical Rehab", icon: <Stethoscope /> },
  { name: "Arthritis", icon: <HeartPulse /> },
  { name: "Neurological Rehab", icon: <Brain /> },
  { name: "Slip Disc", icon: <Syringe /> },
  { name: "Joint Pain", icon: <TimerReset /> },
  { name: "Muscle Pain", icon: <BicepsFlexed /> },
];

export function Conditions() {
  return (
    <section className="py-20 bg-accent/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="Conditions We Treat" 
          subtitle="Comprehensive rehabilitation for a wide range of musculoskeletal and neurological conditions."
        />
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {conditions.map((condition, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-all border border-gray-100 flex flex-col items-center justify-center text-center group cursor-pointer"
            >
              <div className="w-14 h-14 bg-accent/50 text-primary rounded-full flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                {condition.icon}
              </div>
              <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">{condition.name}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
