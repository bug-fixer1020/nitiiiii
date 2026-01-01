import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Sparkles, Clock, Award, CheckCircle2 } from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const Home = () => {
  return (
    <div className="font-sans text-slate-900 selection:bg-rose-100">
      
      {/* --- Hero Section --- */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?q=80&w=2000&auto=format&fit=crop" 
            alt="Beauty Salon Luxury" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
          <motion.div 
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="max-w-2xl text-white"
          >
            <motion.div variants={fadeInUp} className="flex items-center gap-2 mb-6">
              <span className="px-3 py-1 bg-rose-500/20 border border-rose-500/50 rounded-full text-rose-300 text-xs font-semibold uppercase tracking-wider backdrop-blur-sm">
                Premium Beauty Services
              </span>
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-5xl lg:text-7xl font-light leading-tight mb-6">
              Reveal Your <br />
              <span className="font-serif italic text-rose-400">Inner Radiance</span>
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-lg text-slate-300 mb-8 leading-relaxed max-w-lg">
              Experience the art of beauty with our expert stylists and therapists. 
              From rejuvenating facials to transformative hair styling, we craft perfection tailored to you.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
              <Link to="/services" className="px-8 py-4 bg-rose-500 text-white rounded-full font-semibold hover:bg-rose-600 transition-all flex items-center gap-2 group">
                View Services 
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/contact" className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full font-semibold hover:bg-white/20 transition-all">
                Book Consultation
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* --- Stats / Trust Section --- */}
      <section className="bg-rose-50 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "5k+", label: "Happy Clients" },
              { number: "12+", label: "Years Experience" },
              { number: "50+", label: "Expert Staff" },
              { number: "100%", label: "Satisfaction" }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <h3 className="text-4xl font-bold text-rose-500 mb-1">{stat.number}</h3>
                <p className="text-sm text-slate-600 uppercase tracking-widest font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Why Choose Us --- */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-rose-500 font-semibold tracking-widest uppercase text-sm">Why Choose Us</span>
            <h2 className="text-4xl font-light mt-3 mb-6">Beauty Redefined</h2>
            <p className="text-slate-500">We combine luxury, comfort, and expertise to provide you with an unforgettable beauty experience.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              { 
                icon: <Sparkles className="text-rose-500" size={32} />, 
                title: "Premium Products", 
                desc: "We only use high-end, dermatologically tested products to ensure safety and quality." 
              },
              { 
                icon: <Award className="text-rose-500" size={32} />, 
                title: "Expert Stylists", 
                desc: "Our team consists of certified professionals with years of experience in the industry." 
              },
              { 
                icon: <Clock className="text-rose-500" size={32} />, 
                title: "Relaxing Ambiance", 
                desc: "Escape the chaos and unwind in our serene, hygiene-focused environment." 
              }
            ].map((feature, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
                viewport={{ once: true }}
                className="p-8 rounded-2xl bg-slate-50 hover:bg-rose-50/50 transition-colors border border-slate-100 hover:border-rose-100 group"
              >
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-slate-500 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Featured Services Preview --- */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="text-rose-400 font-semibold tracking-widest uppercase text-sm">Our Expertise</span>
              <h2 className="text-4xl font-light mt-3">Featured Services</h2>
            </div>
            <Link to="/services" className="px-6 py-3 border border-slate-700 rounded-full hover:bg-slate-800 transition-colors flex items-center gap-2">
              View All Services <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Bridal Makeup",
                price: "$300",
                image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=600&auto=format&fit=crop"
              },
              {
                title: "Hair Coloring",
                price: "$120",
                image: "https://images.unsplash.com/photo-1560869713-7d0a29430803?q=80&w=600&auto=format&fit=crop"
              },
              {
                title: "Spa Treatment",
                price: "$90",
                image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=600&auto=format&fit=crop"
              }
            ].map((service, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="group relative h-96 rounded-2xl overflow-hidden cursor-pointer"
              >
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90"></div>
                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                  <div className="flex justify-between items-center">
                    <span className="text-rose-400 font-semibold text-lg">{service.price}</span>
                    <span className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center group-hover:bg-rose-500 transition-colors">
                      <ArrowRight size={18} />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Testimonials --- */}
      <section className="py-24 bg-rose-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light">Client Love</h2>
            <div className="mt-4 h-1 w-20 bg-rose-300 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Emily R.",
                role: "Regular Customer",
                text: "The best salon experience I've ever had. The staff is incredibly professional and the atmosphere is so relaxing."
              },
              {
                name: "Jessica M.",
                role: "Bride",
                text: "They made me feel like a princess on my wedding day. My makeup was flawless and lasted all night!"
              },
              {
                name: "Sarah K.",
                role: "Model",
                text: "I trust no one else with my hair. BeenBeauty consistently delivers perfection."
              }
            ].map((review, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <div className="flex gap-1 text-yellow-400 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-slate-600 mb-6 italic">"{review.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{review.name}</h4>
                    <span className="text-xs text-slate-500 uppercase tracking-wide">{review.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CTA Section --- */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto bg-slate-900 rounded-3xl p-12 lg:p-16 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          <div className="relative z-10">
            <h2 className="text-4xl lg:text-5xl font-light text-white mb-6">Ready to Transform?</h2>
            <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">
              Book your appointment today and step into a world of elegance and beauty.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="px-8 py-4 bg-rose-500 text-white rounded-full font-bold hover:bg-rose-600 transition-all">
                Book Appointment
              </Link>
              <Link to="/register" className="px-8 py-4 bg-transparent border border-slate-600 text-white rounded-full font-bold hover:bg-white/10 transition-all">
                Join Membership
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
