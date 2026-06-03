"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, Video, CheckCircle2 } from "lucide-react";

export function ConsultationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-8 rounded-2xl shadow-xl shadow-primary/5 border border-gray-100 text-center max-w-2xl mx-auto"
      >
        <div className="w-16 h-16 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={32} />
        </div>
        <h3 className="text-2xl font-bold text-foreground mb-4">Booking Request Sent!</h3>
        <p className="text-gray-600 mb-6">
          Thank you for reaching out to Movement Lab. Our team will contact you shortly on your mobile number to confirm your appointment.
        </p>
        <button 
          onClick={() => setIsSuccess(false)}
          className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-full font-medium transition-all"
        >
          Book Another Appointment
        </button>
      </motion.div>
    );
  }

  return (
    <div className="bg-white p-6 md:p-10 rounded-2xl shadow-xl shadow-primary/5 border border-gray-100 max-w-4xl mx-auto relative overflow-hidden">
      {/* Decorative accent */}
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary to-secondary"></div>
      
      <div className="text-center mb-10">
        <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3">Book Your Consultation</h3>
        <p className="text-gray-600">Take the first step towards a pain-free life. Fill out the form below and we'll get back to you to confirm your appointment.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Personal Info */}
          <div className="space-y-4">
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1.5">Full Name *</label>
              <input required type="text" id="fullName" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="John Doe" />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="mobile" className="block text-sm font-medium text-gray-700 mb-1.5">Mobile Number *</label>
                <input required type="tel" id="mobile" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="+91" />
              </div>
              <div>
                <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-1.5">Age</label>
                <input type="number" id="age" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="e.g. 35" />
              </div>
            </div>

            <div>
              <label htmlFor="painArea" className="block text-sm font-medium text-gray-700 mb-1.5">Primary Area of Pain</label>
              <select id="painArea" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white">
                <option value="">Select Area</option>
                <option value="back">Back / Spine</option>
                <option value="knee">Knee / Leg</option>
                <option value="neck">Neck / Shoulder</option>
                <option value="sports">Sports Injury</option>
                <option value="post-surgery">Post-Surgery</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          {/* Appointment Info */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Consultation Type *</label>
              <div className="grid grid-cols-2 gap-4">
                <label className="cursor-pointer">
                  <input type="radio" name="consultType" value="offline" className="peer sr-only" defaultChecked />
                  <div className="flex flex-col items-center justify-center p-4 rounded-lg border-2 border-gray-100 peer-checked:border-primary peer-checked:bg-primary/5 transition-all">
                    <MapPin className="text-gray-400 peer-checked:text-primary mb-2" size={24} />
                    <span className="font-medium text-gray-700">Clinic Visit</span>
                  </div>
                </label>
                <label className="cursor-pointer">
                  <input type="radio" name="consultType" value="online" className="peer sr-only" />
                  <div className="flex flex-col items-center justify-center p-4 rounded-lg border-2 border-gray-100 peer-checked:border-primary peer-checked:bg-primary/5 transition-all">
                    <Video className="text-gray-400 peer-checked:text-primary mb-2" size={24} />
                    <span className="font-medium text-gray-700">Online Video</span>
                  </div>
                </label>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1.5">Preferred Date</label>
                <div className="relative">
                  <input type="date" id="date" className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" />
                  <Calendar className="absolute left-3 top-3.5 text-gray-400 pointer-events-none" size={18} />
                </div>
              </div>
              <div>
                <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-1.5">Preferred Time</label>
                <div className="relative">
                  <input type="time" id="time" className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" />
                  <Clock className="absolute left-3 top-3.5 text-gray-400 pointer-events-none" size={18} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1.5">Briefly describe your condition (Optional)</label>
          <textarea id="description" rows={3} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none" placeholder="How long have you been experiencing this pain?"></textarea>
        </div>

        <div className="pt-4">
          <button 
            type="submit" 
            disabled={isSubmitting}
            className="w-full bg-primary hover:bg-primary/90 text-white py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-primary/30 flex items-center justify-center disabled:opacity-70"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Processing...
              </span>
            ) : (
              "Book Consultation Request"
            )}
          </button>
          <p className="text-center text-xs text-gray-500 mt-4 flex items-center justify-center gap-1">
            <span className="text-green-500 text-lg leading-none">&bull;</span> Secure & Confidential
          </p>
        </div>
      </form>
    </div>
  );
}
