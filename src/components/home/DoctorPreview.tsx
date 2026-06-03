"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X, ArrowRight } from "lucide-react";
import Link from "next/link";
import { SectionTitle } from "@/components/shared/SectionTitle";

export function DoctorPreview() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image Side */}
          <div className="w-full lg:w-1/2 relative">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl shadow-primary/20"
            >
              {/* Placeholder for Doctor Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1964&auto=format&fit=crop')" }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 p-8 text-white w-full">
                <div className="bg-primary/90 backdrop-blur text-sm font-semibold px-4 py-1.5 rounded-full inline-block mb-3">
                  Chief Physiotherapist
                </div>
                <h3 className="text-3xl font-bold mb-1">Dr. Mayank Nagariya</h3>
                <p className="text-white/80 text-lg">PT, COMT, COFSNT, CSTT</p>
              </div>
            </motion.div>
          </div>

          {/* Content Side */}
          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <SectionTitle title="Meet Your Expert" align="left" />
              
              <p className="text-xl text-gray-700 leading-relaxed mb-6 font-medium">
                Experienced physiotherapist specializing in chronic pain management, post-surgical rehabilitation, and advanced physiotherapy techniques.
              </p>
              
              <p className="text-gray-600 leading-relaxed mb-10">
                With a passion for identifying and treating the root cause of pain, Dr. Mayank utilizes evidence-based protocols and state-of-the-art robotic technology to ensure optimal recovery for every patient. He believes in empowering patients through education and active rehabilitation.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => setIsVideoOpen(true)}
                  className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full font-semibold transition-all shadow-lg shadow-primary/30 flex items-center justify-center gap-3 text-lg"
                >
                  Watch Introduction <Play fill="currentColor" size={20} />
                </button>
                <Link 
                  href="/about-doctor" 
                  className="bg-white hover:bg-gray-50 text-foreground px-8 py-4 rounded-full font-semibold transition-all flex items-center justify-center gap-2 text-lg border-2 border-gray-100"
                >
                  Full Profile <ArrowRight size={20} />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-black w-full max-w-4xl aspect-video rounded-2xl overflow-hidden relative shadow-2xl"
            >
              <button
                onClick={() => setIsVideoOpen(false)}
                className="absolute top-4 right-4 text-white hover:text-gray-300 z-10 bg-black/50 rounded-full p-2"
              >
                <X size={24} />
              </button>
              {/* YouTube Embed Placeholder */}
              <div className="w-full h-full flex items-center justify-center bg-gray-900 text-white">
                <p className="text-lg">[ YouTube Video Embed Here ]</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
