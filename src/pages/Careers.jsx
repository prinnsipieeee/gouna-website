import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';


import careersHeroImg from '../assets/t5.jpg';

export default function Careers() {
  const openPositions = [
    {
      id: 1,
      title: "Senior Civil Engineer",
      department: "Civil Works",
      location: "Dammam, KSA",
      type: "Full-Time"
    },
    {
      id: 2,
      title: "Electrical Technician",
      department: "Electrical Systems",
      location: "Dammam, KSA",
      type: "Full-Time"
    },
    {
      id: 3,
      title: "Marine Operations Manager",
      department: "Marine Services",
      location: "Jubail, KSA",
      type: "Contract"
    },
    {
      id: 4,
      title: "Safety Inspector (HSE)",
      department: "Quality & Safety",
      location: "Various Sites",
      type: "Full-Time"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative pt-40 pb-32 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={careersHeroImg} alt="Careers at Gouna" className="w-full h-full object-cover opacity-200" />
          <div className="absolute inset-0 bg-slate-800 opacity-50"></div>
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
            <h1 className="text-orange-500 font-bold tracking-widest text-sm uppercase">Join Our Team</h1>
            <div className="w-12 h-0.5 bg-orange-500"></div>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tight leading-tight">
            Build Your Future <br className="hidden md:block"/> With Gouna
          </h2>
          <p className="text-slate-300 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto">
            We are always looking for passionate, skilled, and driven individuals to join our growing multinational family. Take the next step in your engineering and construction career with us.
          </p>
        </motion.div>
      </section>

      {/* 2. WHY JOIN US */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-black text-slate-900">Why Work With Us?</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="p-8 bg-slate-50 border border-slate-100 text-center rounded-sm">
              <div className="w-14 h-14 bg-orange-100 text-orange-500 flex items-center justify-center rounded-full mx-auto mb-6">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">Career Growth</h4>
              <p className="text-slate-600 font-light text-sm">We provide continuous training and certification programs to ensure our team stays at the forefront of the industry.</p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }} className="p-8 bg-slate-50 border border-slate-100 text-center rounded-sm">
              <div className="w-14 h-14 bg-orange-100 text-orange-500 flex items-center justify-center rounded-full mx-auto mb-6">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">Safety First</h4>
              <p className="text-slate-600 font-light text-sm">Your well-being is our priority. We maintain strict adherence to international health and safety protocols on all sites.</p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }} className="p-8 bg-slate-50 border border-slate-100 text-center rounded-sm">
              <div className="w-14 h-14 bg-orange-100 text-orange-500 flex items-center justify-center rounded-full mx-auto mb-6">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">Diverse Culture</h4>
              <p className="text-slate-600 font-light text-sm">Join a multinational team of professionals where collaboration, respect, and innovative thinking are celebrated.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. OPEN POSITIONS */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="mb-12">
            <h3 className="text-3xl font-black text-slate-900 mb-4">Open Positions</h3>
            <p className="text-slate-500 font-light">Explore our current opportunities and apply to become part of the Gouna family.</p>
          </div>

          <div className="space-y-4">
            {openPositions.map((job) => (
              <motion.div 
                key={job.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white p-6 md:p-8 border-l-4 border-slate-200 hover:border-orange-500 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-6 group rounded-sm"
              >
                <div>
                  <h4 className="text-xl font-bold text-slate-900 group-hover:text-orange-500 transition-colors mb-2">{job.title}</h4>
                  <div className="flex flex-wrap gap-4 text-sm text-slate-500 font-light">
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                      {job.department}
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                      {job.type}
                    </span>
                  </div>
                </div>
                <button className="bg-slate-100 hover:bg-orange-500 text-slate-700 hover:text-white font-bold py-3 px-8 text-xs uppercase tracking-widest transition-colors shrink-0">
                  Apply Now
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. GENERAL APPLICATION CTA */}
      <section className="py-16 bg-slate-900 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h3 className="text-2xl font-black text-white mb-4">Don't see a position that fits?</h3>
          <p className="text-slate-400 font-light mb-8">
            We are always accepting resumes from talented professionals. Send us your CV and we'll keep it on file for future opportunities.
          </p>
          <a href="mailto:careers@gouna.com.sa" className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-10 text-sm uppercase tracking-widest transition-colors shadow-lg">
            Submit Your CV
          </a>
        </div>
      </section>

    </div>
  );
}