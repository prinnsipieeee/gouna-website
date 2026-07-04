import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import marineImg from '../../assets/marine.png';
import mechanicalImg from '../../assets/hero-bg.png';
import electricalImg from '../../assets/electrical.png';
import civilImg from '../../assets/civil2.png';

export default function ServicesMain() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      
      {/* Header Section */}
      <section className="pt-32 pb-16 bg-white border-b border-slate-200 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto px-6"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-12 h-0.5 bg-orange-500"></div>
            <h1 className="text-orange-500 font-bold tracking-widest text-xs uppercase">What We Do</h1>
            <div className="w-12 h-0.5 bg-orange-500"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
            Our Core Services
          </h2>
        </motion.div>
      </section>

      {/* Services Card Grid */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Card 1: Marine Services */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col bg-white shadow-lg hover:shadow-2xl transition-all duration-500 group rounded-sm overflow-hidden"
          >
            <div className="pt-10 pb-14 px-6 text-center bg-white relative z-10 h-32 flex items-center justify-center">
              <h3 className="text-xl font-bold text-slate-900 leading-tight">Marine Services <br/> & Salvage</h3>
            </div>
            
            <div className="h-64 relative z-0 overflow-hidden bg-slate-900">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-slate-900 rounded-full flex items-center justify-center border-4 border-white shadow-md z-20 group-hover:-translate-y-2 transition-transform duration-300">
                <svg className="w-8 h-8 text-white group-hover:text-orange-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v12m-6-4a6 6 0 1012 0m-6-16a2 2 0 110 4 2 2 0 010-4zm-4 8h8" /></svg>
              </div>
              
              <img 
                src={marineImg} 
                alt="Marine Services" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100" 
              />
            </div>

            <Link to="/services/marine" className="bg-white py-5 px-6 text-center border-t border-slate-100 mt-auto">
              <span className="text-orange-500 font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 group-hover:text-orange-600 transition-colors">
                Read More 
                <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </span>
            </Link>
          </motion.div>

          {/* Card 2: Mechanical Works */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col bg-white shadow-lg hover:shadow-2xl transition-all duration-500 group rounded-sm overflow-hidden"
          >
            <div className="pt-10 pb-14 px-6 text-center bg-white relative z-10 h-32 flex items-center justify-center">
              <h3 className="text-xl font-bold text-slate-900 leading-tight">Mechanical <br/> & Piping Works</h3>
            </div>
            
            <div className="h-64 relative z-0 overflow-hidden bg-slate-900">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-slate-900 rounded-full flex items-center justify-center border-4 border-white shadow-md z-20 group-hover:-translate-y-2 transition-transform duration-300">
                <svg className="w-8 h-8 text-white group-hover:text-orange-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              </div>
              
              <img 
                src={mechanicalImg} 
                alt="Mechanical Works" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100" 
              />
            </div>

            <Link to="/services/mechanical" className="bg-white py-5 px-6 text-center border-t border-slate-100 mt-auto">
              <span className="text-orange-500 font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 group-hover:text-orange-600 transition-colors">
                Read More 
                <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </span>
            </Link>
          </motion.div>

          {/* Card 3: Electrical Systems */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col bg-white shadow-lg hover:shadow-2xl transition-all duration-500 group rounded-sm overflow-hidden"
          >
            <div className="pt-10 pb-14 px-6 text-center bg-white relative z-10 h-32 flex items-center justify-center">
              <h3 className="text-xl font-bold text-slate-900 leading-tight">Electrical <br/> & Solar Systems</h3>
            </div>
            
            <div className="h-64 relative z-0 overflow-hidden bg-slate-900">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-slate-900 rounded-full flex items-center justify-center border-4 border-white shadow-md z-20 group-hover:-translate-y-2 transition-transform duration-300">
                <svg className="w-8 h-8 text-white group-hover:text-orange-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              
              <img 
                src={electricalImg} 
                alt="Electrical Systems" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100" 
              />
            </div>

            <Link to="/services/electrical" className="bg-white py-5 px-6 text-center border-t border-slate-100 mt-auto">
              <span className="text-orange-500 font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 group-hover:text-orange-600 transition-colors">
                Read More 
                <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </span>
            </Link>
          </motion.div>

          {/* Card 4: Civil Works */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col bg-white shadow-lg hover:shadow-2xl transition-all duration-500 group rounded-sm overflow-hidden"
          >
            <div className="pt-10 pb-14 px-6 text-center bg-white relative z-10 h-32 flex items-center justify-center">
              <h3 className="text-xl font-bold text-slate-900 leading-tight">Civil Works <br/> & Construction</h3>
            </div>
            
            <div className="h-64 relative z-0 overflow-hidden bg-slate-900">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-slate-900 rounded-full flex items-center justify-center border-4 border-white shadow-md z-20 group-hover:-translate-y-2 transition-transform duration-300">
                <svg className="w-8 h-8 text-white group-hover:text-orange-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
              </div>
              
              <img 
                src={civilImg} 
                alt="Civil Works" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100" 
              />
            </div>

            <Link to="/services/civil" className="bg-white py-5 px-6 text-center border-t border-slate-100 mt-auto">
              <span className="text-orange-500 font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 group-hover:text-orange-600 transition-colors">
                Read More 
                <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </span>
            </Link>
          </motion.div>

        </div>
      </section>

      {/* Instant Quote Banner */}
      <section className="py-16 mt-12 bg-white shadow-inner border-y border-slate-100 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="w-full h-full bg-[radial-gradient(#0f172a_1px,transparent_1px)] bg-size-[20px_20px]"></div>
        </div>

        <div className="max-w-6xl mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center md:text-left"
          >
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">
              Get an Instant <span className="text-orange-500">Quote</span> Right Now
            </h2>
            <p className="text-slate-500 mt-2 font-light">Reach out to our experts and get a comprehensive evaluation today.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="shrink-0"
          >
            <Link to="/contact" className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-10 text-sm uppercase tracking-widest transition-colors shadow-lg hover:shadow-orange-500/30">
              Get Your Free Quote Now
            </Link>
          </motion.div>
        </div>
      </section>

    </div>
  );
}