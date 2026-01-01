import React from 'react';
import { motion } from 'framer-motion';

const team = [
  {
    name: "Sarah Jenkins",
    role: "Founder & Creative Director",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop",
  },
  {
    name: "Michael Chen",
    role: "Co-Founder / Operations",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=1000&auto=format&fit=crop",
  },
  {
    name: "Elena Rodriguez",
    role: "Executive Manager",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1000&auto=format&fit=crop",
  },
];

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

const About = () => (
  <div className="bg-white text-slate-900 font-sans selection:bg-rose-100">
    {/* --- Hero Section --- */}
    <section className="max-w-7xl mx-auto px-6 py-24 lg:py-32">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeIn}
        >
          <span className="text-sm font-semibold tracking-widest uppercase text-rose-500">Established 2024</span>
          <h1 className="mt-6 text-5xl lg:text-7xl font-light leading-tight tracking-tight">
            Redefining <span className="italic">Beauty</span> Standards.
          </h1>
          <p className="mt-8 text-lg text-slate-600 leading-relaxed max-w-xl">
            BeenBeauty is a premium beauty parlour dedicated to providing top-notch services 
            in hair care, skin care, and bridal makeup. Our team of experts ensures you 
            get the best treatment using high-quality products.
          </p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-gray-100"
        >
          <img 
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1000&auto=format&fit=crop" 
            alt="Salon interior" 
            className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
          />
        </motion.div>
      </div>
    </section>

    {/* --- Core Values / Philosophy --- */}
    <section className="bg-slate-50 py-24">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.div
           initial="initial"
           whileInView="animate"
           viewport={{ once: true }}
           variants={fadeIn}
        >
          <h2 className="text-3xl font-light">Our Philosophy</h2>
          <div className="mt-4 h-px w-20 bg-rose-300 mx-auto"></div>
          <p className="mt-8 text-xl text-slate-500 max-w-2xl mx-auto italic">
            "We believe beauty is an experience, not just a service. Every detail is crafted to make you feel like your most authentic self."
          </p>
        </motion.div>
      </div>
    </section>

    {/* --- Team Section --- */}
    <section className="max-w-7xl mx-auto px-6 py-24 lg:py-32">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
        <div>
          <h2 className="text-4xl font-light tracking-tight">The Leadership</h2>
          <p className="text-slate-500 mt-2">The visionaries behind BeenBeauty.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-12">
        {team.map((member, index) => (
          <motion.div 
            key={member.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.5 }}
            viewport={{ once: true }}
            className="group"
          >
            <div className="relative overflow-hidden rounded-xl aspect-[3/4] mb-6 bg-gray-100">
              <img 
                src={member.image} 
                alt={member.name} 
                className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <h3 className="text-xl font-medium text-slate-900">{member.name}</h3>
            <p className="text-rose-500 font-medium text-sm tracking-wide uppercase mt-1">{member.role}</p>
          </motion.div>
        ))}
      </div>
    </section>

    {/* --- Call to Action --- */}
    <section className="max-w-7xl mx-auto px-6 py-24 border-t border-slate-100">
       <div className="bg-slate-900 rounded-3xl p-12 lg:p-24 text-center text-white relative overflow-hidden">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-5xl font-light mb-8">Ready for a transformation?</h2>
            <button className="px-8 py-4 bg-white text-slate-900 rounded-full font-medium hover:bg-rose-50 transition-colors">
              Book Your Appointment
            </button>
          </motion.div>
          {/* Subtle decorative circle */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-rose-500/10 rounded-full blur-3xl"></div>
       </div>
    </section>
  </div>
);

export default About;