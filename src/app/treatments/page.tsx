"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { ConsultationForm } from "@/components/shared/ConsultationForm";
import { CheckCircle2, Clock, PlusCircle } from "lucide-react";

const allTreatments = [
  {
    id: "robotic-spinal",
    title: "Robotic Spinal Decompression Therapy",
    description: "A highly advanced, non-surgical treatment for back pain, sciatica, and bulging discs. The robotic technology gently stretches the spine, relieving pressure on the affected discs and nerves, allowing oxygen and nutrients to flow back into the disc for accelerated healing.",
    benefits: ["Non-invasive alternative to surgery", "Reduces nerve compression", "Promotes natural disc healing", "Painless and relaxing procedure"],
    conditions: ["Herniated/Bulging Discs", "Sciatica", "Spinal Stenosis", "Degenerative Disc Disease"],
    duration: "30-45 minutes per session",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop",
    faqs: [
      { q: "Is the treatment painful?", a: "No, most patients find it extremely relaxing. Some even fall asleep during the session." },
      { q: "How many sessions will I need?", a: "Typically, a course of 15-20 sessions is recommended, depending on the severity of your condition." }
    ]
  },
  {
    id: "shockwave",
    title: "Shockwave Therapy",
    description: "Extracorporeal Shock Wave Therapy (ESWT) uses high-energy acoustic waves to interact with tissues in the body, leading to accelerated tissue repair and cell growth, analgesia, and mobility restoration.",
    benefits: ["Fast pain relief", "Mobility restoration", "No medication needed", "Breaks down calcification"],
    conditions: ["Plantar Fasciitis", "Tennis Elbow", "Calcific Tendinitis", "Achilles Tendinopathy"],
    duration: "15-20 minutes per session",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop",
    faqs: [
      { q: "How does it feel?", a: "You may experience slight discomfort during the procedure, but the intensity is adjusted to your tolerance." },
      { q: "When will I feel better?", a: "Many patients experience a significant reduction in pain immediately after the first session." }
    ]
  },
  {
    id: "robotic-knee",
    title: "Robotic Knee Decompression Therapy",
    description: "A specialized non-surgical treatment designed specifically for chronic knee pain. It creates a vacuum effect in the knee joint, drawing in nutrient-rich fluids and stimulating the natural healing processes of cartilage and tissues.",
    benefits: ["Delays or prevents knee replacement", "Improves joint mobility", "Reduces inflammation", "Stimulates cartilage regeneration"],
    conditions: ["Knee Osteoarthritis", "Meniscus Tears", "Patellofemoral Pain Syndrome", "Chronic Knee Pain"],
    duration: "20-30 minutes per session",
    image: "https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=2070&auto=format&fit=crop",
    faqs: [
      { q: "Can it cure osteoarthritis?", a: "While it cannot reverse arthritis completely, it significantly reduces pain and improves function, delaying the need for surgery." }
    ]
  }
];

export default function Treatments() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-primary pt-24 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2080&auto=format&fit=crop')] opacity-10 bg-cover bg-center"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6">
              Advanced Treatment Protocols
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
              We leverage the latest in medical technology and evidence-based physiotherapy to deliver superior clinical outcomes for our patients.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Treatments List */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {allTreatments.map((treatment, index) => (
            <motion.div 
              key={treatment.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col gap-12 ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}
            >
              {/* Image Side */}
              <div className="w-full lg:w-5/12">
                <div className="sticky top-24">
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] group">
                    <div 
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                      style={{ backgroundImage: `url('${treatment.image}')` }}
                    ></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                  </div>
                </div>
              </div>
              
              {/* Content Side */}
              <div className="w-full lg:w-7/12">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-secondary/20 p-2 rounded-lg text-secondary">
                    <PlusCircle size={24} />
                  </div>
                  <h2 className="text-3xl font-bold text-foreground">{treatment.title}</h2>
                </div>
                
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  {treatment.description}
                </p>
                
                <div className="grid sm:grid-cols-2 gap-8 mb-8">
                  {/* Benefits */}
                  <div>
                    <h4 className="text-lg font-bold text-foreground mb-4 border-b pb-2">Key Benefits</h4>
                    <ul className="space-y-3">
                      {treatment.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-start gap-2 text-gray-700">
                          <CheckCircle2 className="text-green-500 shrink-0 mt-0.5" size={18} />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {/* Conditions */}
                  <div>
                    <h4 className="text-lg font-bold text-foreground mb-4 border-b pb-2">Suitable For</h4>
                    <ul className="space-y-3">
                      {treatment.conditions.map((condition, i) => (
                        <li key={i} className="flex items-start gap-2 text-gray-700">
                          <div className="w-2 h-2 bg-primary rounded-full shrink-0 mt-2"></div>
                          <span>{condition}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 text-primary font-semibold mb-8 bg-primary/5 p-4 rounded-xl border border-primary/10 w-max">
                  <Clock size={20} />
                  <span>Duration: {treatment.duration}</span>
                </div>
                
                {/* FAQs */}
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                  <h4 className="font-bold text-foreground mb-4">Common Questions</h4>
                  <div className="space-y-4">
                    {treatment.faqs.map((faq, i) => (
                      <div key={i}>
                        <p className="font-semibold text-gray-800 mb-1">Q: {faq.q}</p>
                        <p className="text-gray-600 text-sm">A: {faq.a}</p>
                      </div>
                    ))}
                  </div>
                </div>
                
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Book Consultation */}
      <section className="py-20 bg-accent/30 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            title="Book Your Assessment" 
            subtitle="Let our experts design a customized treatment protocol using these advanced technologies specifically for your condition."
          />
          <ConsultationForm />
        </div>
      </section>
    </div>
  );
}
