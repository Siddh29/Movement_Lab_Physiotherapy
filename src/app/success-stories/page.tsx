"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { Star, Quote, Play, ChevronLeft, ChevronRight } from "lucide-react";

const stats = [
  { label: "Patients Treated", value: "5,000+" },
  { label: "Success Rate", value: "98%" },
  { label: "Years Experience", value: "10+" },
  { label: "5-Star Reviews", value: "350+" },
];

const reviews = [
  {
    name: "Ramesh Sharma",
    condition: "Chronic Back Pain",
    review: "I had severe back pain for 3 years. After visiting Movement Lab and undergoing robotic decompression therapy, I am completely pain-free. Dr. Mayank is a miracle worker!",
    rating: 5,
  },
  {
    name: "Priya Singh",
    condition: "Post ACL Surgery",
    review: "The post-surgical rehabilitation here is top-notch. The personalized attention and modern equipment helped me get back to playing badminton in record time.",
    rating: 5,
  },
  {
    name: "Amit Patel",
    condition: "Frozen Shoulder",
    review: "I couldn't lift my arm above my shoulder. Within 2 weeks of manual therapy and shockwave treatment, I regained full mobility. Highly recommended clinic in Shivpuri.",
    rating: 5,
  }
];

export default function SuccessStories() {
  const [currentReview, setCurrentReview] = useState(0);

  const nextReview = () => setCurrentReview((prev) => (prev + 1) % reviews.length);
  const prevReview = () => setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length);

  return (
    <div className="bg-white pt-20">
      
      {/* Stats Section */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="text-4xl md:text-5xl font-extrabold mb-2">{stat.value}</div>
                <div className="text-sm md:text-base font-medium text-white/80">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonials */}
      <section className="py-20 bg-accent/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            title="Real Patients, Real Results" 
            subtitle="Watch how we've helped patients overcome severe conditions and return to their normal lives."
          />
          
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((_, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative rounded-2xl overflow-hidden aspect-video bg-gray-900 shadow-lg shadow-primary/10 cursor-pointer"
              >
                <div 
                  className="absolute inset-0 bg-cover bg-center opacity-60 group-hover:opacity-40 transition-opacity"
                  style={{ backgroundImage: `url('https://images.unsplash.com/photo-1551076805-e18690c5e458?q=80&w=2000&auto=format&fit=crop')` }}
                ></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 group-hover:bg-primary transition-all">
                    <Play className="text-white fill-white ml-1" size={32} />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent">
                  <p className="text-white font-medium">Patient Recovery Journey #{index + 1}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Slider */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">What Our Patients Say</h2>
            <div className="flex justify-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="text-yellow-400 fill-yellow-400" size={24} />
              ))}
            </div>
            <p className="text-gray-600 font-medium">4.9/5 Average Rating on Google</p>
          </div>

          <div className="relative bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100 min-h-[300px] flex items-center justify-center text-center">
            <Quote className="absolute top-6 left-6 text-accent w-16 h-16 -z-10 opacity-50" />
            
            <motion.div 
              key={currentReview}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="w-full"
            >
              <p className="text-xl md:text-2xl text-gray-700 italic leading-relaxed mb-8">
                "{reviews[currentReview].review}"
              </p>
              <div>
                <h4 className="text-lg font-bold text-foreground">{reviews[currentReview].name}</h4>
                <p className="text-secondary font-medium">{reviews[currentReview].condition}</p>
              </div>
            </motion.div>

            {/* Controls */}
            <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-4 md:-mx-16 pointer-events-none">
              <button onClick={prevReview} className="w-12 h-12 bg-white rounded-full shadow-lg border border-gray-100 flex items-center justify-center text-gray-600 hover:text-primary transition-colors pointer-events-auto">
                <ChevronLeft size={24} />
              </button>
              <button onClick={nextReview} className="w-12 h-12 bg-white rounded-full shadow-lg border border-gray-100 flex items-center justify-center text-gray-600 hover:text-primary transition-colors pointer-events-auto">
                <ChevronRight size={24} />
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
