import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Instagram, Facebook, Twitter } from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

const Contact = () => {
  return (
    <div className="bg-white text-slate-900 font-sans selection:bg-rose-100">
      {/* --- Header Section --- */}
      <section className="max-w-7xl mx-auto px-6 pt-24 pb-12">
        <motion.div 
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeIn}
          className="max-w-3xl"
        >
          <span className="text-sm font-semibold tracking-widest uppercase text-rose-500">Get in Touch</span>
          <h1 className="mt-6 text-5xl lg:text-7xl font-light leading-tight tracking-tight italic">
            Let’s start your <span className="not-italic font-normal">Transformation.</span>
          </h1>
          <p className="mt-8 text-lg text-slate-500 leading-relaxed">
            Whether you have a question about our services or want to book a specialized bridal consultation, our team is here to assist you.
          </p>
        </motion.div>
      </section>

      {/* --- Main Contact Grid --- */}
      <section className="max-w-7xl mx-auto px-6 py-12 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-16">
          
          {/* Left Side: Contact Info */}
          <motion.div 
            className="lg:col-span-4 space-y-12"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            {/* Address */}
            <div className="group">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-slate-50 rounded-full group-hover:bg-rose-50 transition-colors">
                  <MapPin size={20} className="text-slate-600 group-hover:text-rose-500" />
                </div>
                <h3 className="text-sm font-bold uppercase tracking-widest">Visit Us</h3>
              </div>
              <p className="text-slate-600 pl-14">123 Beauty Lane,<br />Glamour City, GC 50231</p>
            </div>

            {/* Phone & Email */}
            <div className="group">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-slate-50 rounded-full group-hover:bg-rose-50 transition-colors">
                  <Phone size={20} className="text-slate-600 group-hover:text-rose-500" />
                </div>
                <h3 className="text-sm font-bold uppercase tracking-widest">Call or Email</h3>
              </div>
              <div className="pl-14 space-y-1">
                <p className="text-slate-600 hover:text-rose-500 transition-colors">+1 234 567 890</p>
                <p className="text-slate-600 hover:text-rose-500 transition-colors">info@beenbeauty.com</p>
              </div>
            </div>

            {/* Hours */}
            <div className="group">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-slate-50 rounded-full group-hover:bg-rose-50 transition-colors">
                  <Clock size={20} className="text-slate-600 group-hover:text-rose-500" />
                </div>
                <h3 className="text-sm font-bold uppercase tracking-widest">Opening Hours</h3>
              </div>
              <div className="pl-14 text-slate-600">
                <p>Mon - Sat: 09:00 AM - 08:00 PM</p>
                <p>Sunday: Closed</p>
              </div>
            </div>

            {/* Socials */}
            <div className="pl-14 flex gap-6 pt-4">
              <Instagram className="cursor-pointer text-slate-400 hover:text-rose-500 transition-colors" size={20} />
              <Facebook className="cursor-pointer text-slate-400 hover:text-rose-500 transition-colors" size={20} />
              <Twitter className="cursor-pointer text-slate-400 hover:text-rose-500 transition-colors" size={20} />
            </div>
          </motion.div>

          {/* Right Side: Professional Form */}
          <motion.div 
            className="lg:col-span-8 bg-slate-50 p-8 lg:p-12 rounded-3xl"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <form className="grid md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-tighter text-slate-400">Full Name</label>
                <input 
                  type="text" 
                  placeholder="Jane Doe" 
                  className="w-full bg-transparent border-b border-slate-200 py-3 focus:outline-none focus:border-rose-500 transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-tighter text-slate-400">Email Address</label>
                <input 
                  type="email" 
                  placeholder="jane@example.com" 
                  className="w-full bg-transparent border-b border-slate-200 py-3 focus:outline-none focus:border-rose-500 transition-colors"
                />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-xs font-bold uppercase tracking-tighter text-slate-400">Subject</label>
                <select className="w-full bg-transparent border-b border-slate-200 py-3 focus:outline-none focus:border-rose-500 transition-colors">
                  <option>Bridal Makeup Inquiry</option>
                  <option>Hair Styling Appointment</option>
                  <option>Skin Care Consultation</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-xs font-bold uppercase tracking-tighter text-slate-400">Message</label>
                <textarea 
                  rows="4" 
                  placeholder="How can we help you today?" 
                  className="w-full bg-transparent border-b border-slate-200 py-3 focus:outline-none focus:border-rose-500 transition-colors resize-none"
                ></textarea>
              </div>
              <div className="md:col-span-2 pt-4">
                <button className="w-full md:w-auto px-12 py-4 bg-slate-900 text-white rounded-full font-medium hover:bg-rose-500 transition-all duration-300 transform hover:-translate-y-1">
                  Send Message
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      {/* --- Minimal Map Section / Image --- */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="h-[400px] w-full rounded-3xl overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-1000"
        >
          {/* Replace with an actual Google Maps iframe if desired */}
          <img 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop" 
            alt="Our Studio Office" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/10 pointer-events-none"></div>
        </motion.div>
      </section>
    </div>
  );
};

export default Contact;