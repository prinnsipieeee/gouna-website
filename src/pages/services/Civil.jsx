import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

import civilHeroImg from '../../assets/civil2.png'; 
import team1Img from '../../assets/t1.png';
import team2Img from '../../assets/t2.png';
import team3Img from '../../assets/t3.png';
import team4Img from '../../assets/t5.jpg';

import projWarehouseImg from '../../assets/proj-warehouse.png';
import projCommercialImg from '../../assets/proj-commercial.png';
import projHousingImg from '../../assets/proj-housing.png';

export default function Civil() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative pt-40 pb-32 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={civilHeroImg} alt="Civil Works & Construction" className="w-full h-full object-cover opacity-30" />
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
            <h1 className="text-orange-500 font-bold tracking-widest text-sm uppercase">Civil Construction</h1>
            <div className="w-12 h-0.5 bg-orange-500"></div>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tight leading-tight">
            Building the Foundation <br className="hidden md:block"/> of Saudi Arabia's Future
          </h2>
          <p className="text-slate-300 text-lg md:text-xl font-light leading-relaxed max-w-3xl mx-auto">
            Established in 2019, GOUNA Company Ltd. is a 100% Saudi-owned enterprise delivering excellence in civil works, MEP fit-outs, and general construction. We combine multinational expertise with the agility of a local company.
          </p>
        </motion.div>
      </section>

      {/* 2. MISSION, VISION & CORE VALUES */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-3xl font-black text-slate-900 mb-6">Our Mission & Vision</h3>
            <p className="text-slate-600 font-light leading-relaxed mb-6">
              <strong className="text-slate-900 font-bold">Mission:</strong> To deliver unique and strategic solutions across the Kingdom of Saudi Arabia. We believe in continuous growth through new ideas, tackling challenges with insight, confidence, and a firm commitment to providing the best possible services at competitive prices.
            </p>
            <p className="text-slate-600 font-light leading-relaxed mb-8">
              <strong className="text-slate-900 font-bold">Vision:</strong> To achieve excellence and become a regional industry leader by providing innovative, cost-effective, and reliable contracting services, setting the standard for other growing companies to follow.
            </p>
            <a 
                href="/Civil-Profile.pdf" 
                download="Civil-Profile.pdf"
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 text-xs uppercase tracking-widest transition-colors shadow-lg shadow-orange-500/20 inline-block"
              >
                Download Full Civil Profile PDF
              </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-slate-50 p-10 border border-slate-100 shadow-xl rounded-sm"
          >
            <h3 className="text-xl font-black text-slate-900 uppercase tracking-widest mb-8 border-b border-slate-200 pb-4">Company Core Values</h3>
            <div className="grid grid-cols-2 gap-y-6 gap-x-4">
              {[
                "Hard Work", "Leadership", 
                "Honesty", "Integrity", 
                "Innovation", "Teamwork", 
                "Quality"
              ].map((value, i) => (
                <div key={i} className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  <span className="font-bold text-slate-700">{value}</span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </section>

      {/* 3. WHY CHOOSE US */}
      <section className="py-20 bg-slate-950 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="bg-slate-900 p-8 border border-slate-800 hover:border-orange-500 transition-colors">
            <div className="w-12 h-12 bg-orange-500/10 text-orange-500 flex items-center justify-center rounded-full mb-6">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <h4 className="text-xl font-bold mb-4">Why Choose Us?</h4>
            <p className="text-slate-400 font-light text-sm leading-relaxed">We pride ourselves on a reputation built around people, offering excellence and an assured quality product that is second to none in modern construction.</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }} className="bg-slate-900 p-8 border border-slate-800 hover:border-orange-500 transition-colors">
            <div className="w-12 h-12 bg-orange-500/10 text-orange-500 flex items-center justify-center rounded-full mb-6">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
            </div>
            <h4 className="text-xl font-bold mb-4">What Makes Us Unique?</h4>
            <p className="text-slate-400 font-light text-sm leading-relaxed">Our highly professional human resources, strict punctuality, and absolute commitment to meeting client requirements even under intense market competition.</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }} className="bg-slate-900 p-8 border border-slate-800 hover:border-orange-500 transition-colors">
            <div className="w-12 h-12 bg-orange-500/10 text-orange-500 flex items-center justify-center rounded-full mb-6">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
            </div>
            <h4 className="text-xl font-bold mb-4">Our Services</h4>
            <p className="text-slate-400 font-light text-sm leading-relaxed">Carrying out general construction concepts, design, planning, and implementation of civil works (structural, asphalting, earthworks) and comprehensive MEP fit-outs.</p>
          </motion.div>

        </div>
      </section>

      {/* 4. FEATURED PROJECTS */}
      <section className="py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-black text-slate-900">Our Previous Projects</h3>
            <p className="text-slate-500 mt-4 font-light">Showcasing our civil engineering capabilities and successful deliveries.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Project 1 */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="bg-white group cursor-pointer shadow-md hover:shadow-2xl transition-shadow rounded-sm overflow-hidden">
              <div className="h-64 overflow-hidden bg-slate-900">
                <img src={projWarehouseImg} alt="Warehouse Project" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100" />
              </div>
              <div className="p-8 border-t-4 border-orange-500">
                <h4 className="text-2xl font-black text-slate-900 mb-2">Warehouse Facility</h4>
                <p className="text-slate-500 font-light text-sm"><span className="font-bold text-slate-700">Client:</span> Oil Chemistry Industrial Company</p>
              </div>
            </motion.div>

            {/* Project 2 */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }} className="bg-white group cursor-pointer shadow-md hover:shadow-2xl transition-shadow rounded-sm overflow-hidden">
              <div className="h-64 overflow-hidden bg-slate-900">
                <img src={projCommercialImg} alt="Commercial Project" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100" />
              </div>
              <div className="p-8 border-t-4 border-slate-900">
                <h4 className="text-2xl font-black text-slate-900 mb-2">Commercial Building</h4>
                <p className="text-slate-500 font-light text-sm"><span className="font-bold text-slate-700">Client:</span> C & P Company</p>
              </div>
            </motion.div>

            {/* Project 3 */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }} className="bg-white group cursor-pointer shadow-md hover:shadow-2xl transition-shadow rounded-sm overflow-hidden">
              <div className="h-64 overflow-hidden bg-slate-900">
                <img src={projHousingImg} alt="Housing Project" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100" />
              </div>
              <div className="p-8 border-t-4 border-orange-500">
                <h4 className="text-2xl font-black text-slate-900 mb-2">Housing Development</h4>
                <p className="text-slate-500 font-light text-sm"><span className="font-bold text-slate-700">Client:</span> Star Builders Developer</p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 5. OUR TEAM GALLERY */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h3 className="text-3xl font-black text-slate-900 mb-2">Our Dedicated Team</h3>
              <p className="text-slate-500 font-light">Highly qualified engineers, technicians, and specialized workers on the field.</p>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4"
          >
            <div className="aspect-video bg-slate-900 rounded-sm overflow-hidden shadow-sm">
              <img src={team1Img} alt="Gouna Team 1" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="aspect-video bg-slate-900 rounded-sm overflow-hidden shadow-sm">
              <img src={team2Img} alt="Gouna Team 2" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="aspect-video bg-slate-900 rounded-sm overflow-hidden shadow-sm">
              <img src={team3Img} alt="Gouna Team 3" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="aspect-video bg-slate-900 rounded-sm overflow-hidden shadow-sm">
              <img src={team4Img} alt="Gouna Team 4" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. CALL TO ACTION BANNER */}
      <section className="py-16 bg-orange-500 text-center">
        <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight mb-2">Ready to Start Your Project?</h3>
            <p className="text-orange-100 font-light">Consult with our civil engineering experts today.</p>
          </div>
          <Link to="/contact" className="bg-white text-orange-600 hover:bg-slate-900 hover:text-white font-bold py-4 px-10 text-sm uppercase tracking-widest transition-colors shadow-lg shrink-0">
            Get a Quote
          </Link>
        </div>
      </section>

    </div>
  );
}