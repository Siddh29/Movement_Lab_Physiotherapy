"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { ConsultationForm } from "@/components/shared/ConsultationForm";
import { Video, ActivitySquare, Home, ClipboardList, LineChart } from "lucide-react";

const features = [
  {
    icon: <Video size={32} />,
    title: "Video Consultations",
    description: "One-on-one secure video calls with Dr. Mayank to diagnose, discuss, and treat your condition from anywhere."
  },
  {
    icon: <ActivitySquare size={32} />,
    title: "Exercise Monitoring",
    description: "Live feedback and corrections on your form and technique to ensure exercises are performed safely and effectively."
  },
  {
    icon: <Home size={32} />,
    title: "Home Rehabilitation Plans",
    description: "Customized exercise programs designed specifically for the equipment and space you have available at home."
  },
  {
    icon: <ClipboardList size={32} />,
    title: "Follow-up Sessions",
    description: "Regular check-ins to modify your treatment plan as you progress through your rehabilitation journey."
  },
  {
    icon: <LineChart size={32} />,
    title: "Progress Tracking",
    description: "Digital tracking of your pain levels, mobility, and strength improvements week over week."
  }
];

export default function VirtualRehab() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-foreground text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516302752946-60f8c32d4bfa?q=80&w=2070&auto=format&fit=crop')] opacity-20 bg-cover bg-center mix-blend-overlay"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-secondary font-medium mb-6">
                <Video size={20} />
                <span>Telehealth Services Available</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6">
                Online Physiotherapy & Virtual Rehabilitation
              </h1>
              <p className="text-xl text-gray-300 leading-relaxed mb-8">
                Get expert guidance and personalized rehabilitation programs from the comfort of your home. Location is no longer a barrier to your recovery.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            title="How Virtual Rehab Works" 
            subtitle="We've streamlined our online consultation process to deliver the same high-quality care you would receive in our clinic."
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-gray-100 group"
              >
                <div className="w-16 h-16 bg-accent rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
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

      {/* CTA / Booking Form */}
      <section className="py-20 bg-accent/30 border-t border-gray-100" id="book-online">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            title="Book Your Online Session" 
            subtitle="Select 'Online Video' as your consultation type in the form below."
          />
          <ConsultationForm />
        </div>
      </section>
    </div>
  );
}
