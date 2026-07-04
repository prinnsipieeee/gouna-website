import  { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

// I-import mo ang mga totoong images mo dito
import mechHeroImg from '../../assets/hero-bg.png'; 
import mechGal1 from '../../assets/mech-1.png';
import mechGal2 from '../../assets/mech-2.png';
import mechGal3 from '../../assets/mech-3.png';
import mechGal4 from '../../assets/mech-4.png';
import mechGal5 from '../../assets/mech-5.png';
import mechGal6 from '../../assets/mech-6.png';

export default function Mechanical() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative pt-40 pb-32 bg-slate-900 overflow-hidden">
        {/* Background Image with Dark Overlay */}
        <div className="absolute inset-0 z-0">
          <img src={mechHeroImg} alt="Mechanical Industries" className="w-full h-full object-cover opacity-30" />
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
            <h1 className="text-orange-500 font-bold tracking-widest text-sm uppercase">Mechanical Works</h1>
            <div className="w-12 h-0.5 bg-orange-500"></div>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tight leading-tight">
            Advanced Mechanical <br className="hidden md:block"/> Industries & Piping
          </h2>
          <p className="text-slate-300 text-lg md:text-xl font-light leading-relaxed max-w-3xl mx-auto">
            We provide comprehensive mechanical services across various sectors including oil & gas, petrochemical, water desalination, and renewable energy. Our skilled teams ensure 24/7 plant maintenance, construction, and equipment supply with absolute precision.
          </p>
        </motion.div>
      </section>

      {/* 2. CORE PROCESS (EPCI) - 4 Column Cards */}
      <section className="py-20 bg-white relative z-20 -mt-10 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Engineering", icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" },
              { step: "02", title: "Procurement", icon: "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" },
              { step: "03", title: "Construction", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" },
              { step: "04", title: "Inspection", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" }
            ].map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-slate-50 p-8 border border-slate-100 shadow-lg hover:border-orange-500 hover:shadow-orange-500/10 transition-all group rounded-sm"
              >
                <div className="flex justify-between items-start mb-6">
                  <svg className="w-10 h-10 text-slate-400 group-hover:text-orange-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d={item.icon}></path></svg>
                  <span className="text-3xl font-black text-slate-200 group-hover:text-orange-100 transition-colors">{item.step}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 uppercase tracking-wide">{item.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. QUALITY POLICY (Dark Highlight Section) */}
      <section className="py-20 bg-slate-950 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#f97316_1px,transparent_1px)] bg-size-[20px_20px] opacity-5"></div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto px-6 relative z-10"
        >
          <h3 className="text-orange-500 font-bold tracking-widest text-xs uppercase mb-4">Our Commitment</h3>
          <h4 className="text-3xl md:text-4xl font-black text-white mb-6">Quality Policy</h4>
          <p className="text-slate-400 text-lg font-light leading-relaxed">
            Quality management includes the determination of a quality policy, creating and implementing quality planning and assurance, quality control and quality improvement. We are committed to apply all quality procedures to deliver a good and sustainable service and to maintain a desired level of excellence.
          </p>
        </motion.div>
      </section>

      {/* 4. MAINTENANCE & INSPECTION (Split Layout: List + Grid Gallery) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Column: The Long List */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-3xl font-black text-slate-900 mb-8">Maintenance & Inspection Activities</h3>
            <ul className="space-y-4">
              {[
                "Static equipment maintenance (pressure vessel, heat exchanger, valves, piping, tanks, etc.)",
                "Rotating equipment maintenance (pumps, compressor, turbines, air cooler fan, blowers)",
                "Heat exchanger jet and chemical cleaning activities; Supply new heat exchanger different types",
                "Pressure vessels maintenance activities required (U stamp)",
                "Pressure safety and relieve valves maintenance and calibration",
                "Piping maintenance activities (cutting, welding, painting, insulation)",
                "PMI (Positive Material Identification) for required material",
                "Boilers and fired heaters coils replacement and inspection",
                "Scaffolding required to carry out maintenance activities with qualified team",
                "Vibration analysis by qualified and certified engineers and technicians",
                "Supply all equipment required in maintenance (generators, welding machines, tools, cranes, trucks)"
              ].map((activity, i) => (
                <li key={i} className="flex items-start gap-4 p-3 hover:bg-slate-50 transition-colors rounded-sm border-l-2 border-transparent hover:border-orange-500">
                  <svg className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                  <span className="text-slate-600 font-light text-sm leading-relaxed">{activity}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <a 
                href="/Mechanical-Profile.pdf" 
                download="Mechinical-Profile.pdf"
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 text-xs uppercase tracking-widest transition-colors shadow-lg shadow-orange-500/20 inline-block"
              >
                Download Full Mechanical Profile PDF
              </a>
            </div>
          </motion.div>

          {/* Right Column: Clean Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="h-48 md:h-64 bg-slate-900 rounded-sm overflow-hidden shadow-md">
              <img src={mechGal1} alt="Mechanical Activity 1" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700 opacity-90 hover:opacity-100" />
            </div>
            <div className="h-48 md:h-64 bg-slate-900 rounded-sm overflow-hidden shadow-md mt-8">
              <img src={mechGal2} alt="Mechanical Activity 2" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700 opacity-90 hover:opacity-100" />
            </div>
            <div className="h-48 md:h-64 bg-slate-900 rounded-sm overflow-hidden shadow-md">
              <img src={mechGal3} alt="Mechanical Activity 3" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700 opacity-90 hover:opacity-100" />
            </div>
            <div className="h-48 md:h-64 bg-slate-900 rounded-sm overflow-hidden shadow-md mt-8">
              <img src={mechGal4} alt="Mechanical Activity 4" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700 opacity-90 hover:opacity-100" />
            </div>
            <div className="h-48 md:h-64 bg-slate-900 rounded-sm overflow-hidden shadow-md">
              <img src={mechGal5} alt="Mechanical Activity 5" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700 opacity-90 hover:opacity-100" />
            </div>
            <div className="h-48 md:h-64 bg-slate-900 rounded-sm overflow-hidden shadow-md mt-8">
              <img src={mechGal6} alt="Mechanical Activity 6" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700 opacity-90 hover:opacity-100" />
            </div>
          </motion.div>

        </div>
      </section>

      {/* 5. CALL TO ACTION BANNER */}
      <section className="py-16 bg-orange-500 text-center">
        <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight mb-2">Need Industrial Solutions?</h3>
            <p className="text-orange-100 font-light">Contact our mechanical engineering team today.</p>
          </div>
          <Link to="/contact" className="bg-white text-orange-600 hover:bg-slate-900 hover:text-white font-bold py-4 px-10 text-sm uppercase tracking-widest transition-colors shadow-lg shrink-0">
            Find Solution
          </Link>
        </div>
      </section>

    </div>
  );
}