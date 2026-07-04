import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

import heroImg from '../../assets/marine-hero.png'; 
import wreckImg from '../../assets/wreck-removal.png';
import harbourImg from '../../assets/harbour.png';
import vesselsImg from '../../assets/vessels.png';
import desalinationImg from '../../assets/desalination.png';
import atonImg from '../../assets/aton.png';
import underwaterImg from '../../assets/underwater.png';
import supplyImg from '../../assets/supply.png';

export default function Marine() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative pt-40 pb-32 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={heroImg} alt="Marine Offshore" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-900/80 to-transparent"></div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 max-w-5xl mx-auto px-6 text-center"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-0.5 bg-orange-500"></div>
            <h1 className="text-orange-500 font-bold tracking-widest text-sm uppercase">Marine Services</h1>
            <div className="w-12 h-0.5 bg-orange-500"></div>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tight leading-tight">
            Wide Range of Onshore & <br className="hidden md:block"/> Offshore Marine Services
          </h2>
          <p className="text-slate-300 text-lg md:text-xl font-light leading-relaxed max-w-3xl mx-auto">
            Our commitment to marine engineering standards ensures high-quality, cost-effective, and on-time delivery. With highly trained engineers and divers, we provide innovative solutions and direct supervision for all your underwater and offshore needs.
          </p>
        </motion.div>
      </section>

      {/* 2. CORE MARINE SERVICES */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-black text-slate-900">Our Core Portfolio</h3>
            <p className="text-slate-500 mt-4 font-light">Comprehensive marine solutions tailored to industry demands.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {[
              { img: wreckImg, title: "Wreck Removal & Salvage" },
              { img: harbourImg, title: "Harbour & Civil Construction" },
              { img: vesselsImg, title: "Vessels & Marine Industry" },
              { img: desalinationImg, title: "Water Desalination & Electrical Plants" },
              { img: atonImg, title: "Aid to Navigation (AtoN)" },
              { img: underwaterImg, title: "Other Underwater Operations" }
            ].map((service, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative h-72 group overflow-hidden bg-slate-900 rounded-sm shadow-md"
              >
                <img 
                  src={service.img} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-40" 
                />
                <div className="absolute inset-0 flex items-end p-6">
                  <div className="bg-white/95 backdrop-blur-sm p-4 w-full transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 border-l-4 border-orange-500">
                    <h4 className="text-slate-900 font-bold leading-tight">{service.title}</h4>
                  </div>
                </div>
              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* 3. SUPPLY DIVISION */}
      <section className="py-24 bg-slate-950 relative overflow-hidden flex items-center">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-900 transform skew-x-12 translate-x-32 hidden lg:block"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-orange-500 font-bold tracking-widest text-xs uppercase mb-4">Logistics & Support</h3>
            <h4 className="text-4xl font-black text-white mb-6">Supply Division</h4>
            <p className="text-slate-400 font-light mb-8 leading-relaxed">
              We operate a comprehensive general supply network for marine vessels, ensuring your operations never experience downtime. Our inventory includes, but is not limited to:
            </p>
            
            <ul className="space-y-4 mb-10">
              {[
                "Lifesaving appliances & safety gear",
                "Industrial pipe casing",
                "Specialized marine grease & lubricants",
                "Offshore catering services",
                "Mechanical, electrical, and hydraulic spare parts"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-300">
                  <svg className="w-5 h-5 text-orange-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                  <span className="font-light">{item}</span>
                </li>
              ))}
            </ul>

              <a 
                href="/Marine-Profile.pdf" 
                download="Marine-Profile.pdf" 
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2.5 px-6 text-xs uppercase tracking-widest transition-colors shadow-md inline-block cursor-pointer"
              >
                Download Full Marine Profile PDF
              </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-125 bg-slate-800 rounded-sm overflow-hidden shadow-2xl border border-slate-700"
          >
            <img 
              src={supplyImg} 
              alt="Marine Supply Division" 
              className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-500" 
            />
          </motion.div>

        </div>
      </section>

      {/* 4. CALL TO ACTION BANNER */}
      <section className="py-16 bg-orange-500 text-center">
        <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight mb-2">Need Industrial Solutions?</h3>
            <p className="text-orange-100 font-light">Contact our marine engineering team today.</p>
          </div>
          <Link to="/contact" className="bg-white text-orange-600 hover:bg-slate-900 hover:text-white font-bold py-4 px-10 text-sm uppercase tracking-widest transition-colors shadow-lg shrink-0">
            Find Solution
          </Link>
        </div>
      </section>

    </div>
  );
}