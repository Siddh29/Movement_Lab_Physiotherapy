"use client";

import { motion } from "framer-motion";
import { Award, BookOpen, GraduationCap, Star, ShieldCheck } from "lucide-react";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { ConsultationForm } from "@/components/shared/ConsultationForm";
import Image from "next/image";

export default function AboutDoctor() {
  return (
    <div className="bg-white">
      {/* Hero Profile Section */}
      <section className="bg-accent/40 pt-20 pb-24 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-5/12">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5] border-4 border-white"
              >
                <div 
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: "url('https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1964&auto=format&fit=crop')" }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </motion.div>
            </div>
            
            <div className="w-full lg:w-7/12">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-4">
                  Dr. Mayank Nagariya <span className="text-primary text-2xl md:text-3xl font-bold">(PT)</span>
                </h1>
                <p className="text-xl text-gray-600 mb-8 max-w-2xl leading-relaxed">
                  Skilled and passionate physiotherapist specializing in pain management and post-surgical rehabilitation.
                </p>

                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-8 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-2 h-full bg-secondary"></div>
                  <h3 className="text-lg font-semibold text-gray-500 uppercase tracking-wider mb-2">Treatment Philosophy</h3>
                  <p className="text-2xl font-serif text-foreground italic">
                    "We identify and treat the root cause of pain rather than simply masking symptoms."
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-50">
                    <div className="bg-primary/10 p-3 rounded-lg text-primary">
                      <GraduationCap size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground">10+ Years</h4>
                      <p className="text-sm text-gray-500">Experience</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-50">
                    <div className="bg-secondary/10 p-3 rounded-lg text-secondary">
                      <Star size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground">5000+</h4>
                      <p className="text-sm text-gray-500">Happy Patients</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Qualifications & Expertise */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="bg-accent p-4 rounded-xl text-primary">
                  <Award size={32} />
                </div>
                <h2 className="text-3xl font-bold text-foreground">Certifications</h2>
              </div>
              <ul className="space-y-4">
                {[
                  { name: "COMT", desc: "Certified Orthopedic Manual Therapist" },
                  { name: "COFSNT", desc: "Certified Orthopedic Functional Sports Nutrition Therapist" },
                  { name: "CSTT", desc: "Certified Sports Taping Therapist" }
                ].map((cert, index) => (
                  <li key={index} className="flex gap-4 p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:border-primary/30 transition-colors">
                    <ShieldCheck className="text-secondary shrink-0 mt-1" size={24} />
                    <div>
                      <h4 className="text-xl font-bold text-foreground">{cert.name}</h4>
                      <p className="text-gray-600">{cert.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Expertise */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="bg-accent p-4 rounded-xl text-primary">
                  <BookOpen size={32} />
                </div>
                <h2 className="text-3xl font-bold text-foreground">Clinical Expertise</h2>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Chronic Knee Pain",
                  "Chronic Back Pain",
                  "Neck Pain",
                  "Sports Injuries",
                  "Post Surgical Rehab",
                  "Conservative Care",
                  "Robotic Rehabilitation"
                ].map((skill, index) => (
                  <div key={index} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="font-semibold text-gray-800">{skill}</span>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Book Consultation */}
      <section className="py-20 bg-accent/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            title="Ready to Start Your Recovery?" 
            subtitle="Book a consultation with Dr. Mayank Nagariya and take the first step towards a pain-free life."
          />
          <ConsultationForm />
        </div>
      </section>
    </div>
  );
}
