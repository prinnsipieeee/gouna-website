import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

// I-import ang mga totoong images mo dito
import elecHeroImg from '../../assets/electrical.png'; 
import switchgearImg from '../../assets/switchgear.png';
import transformersImg from '../../assets/transformer.png';
import ringImg from '../../assets/ring.png';
import electricalImg from '../../assets/electrical2.png';
import electricalPanelImg from '../../assets/electricalpanel.png';
import powerCableImg from '../../assets/powercable.png';

export default function Electrical() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative pt-40 pb-32 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={elecHeroImg} alt="Electrical Industries" className="w-full h-full object-cover opacity-30" />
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
            <h1 className="text-orange-500 font-bold tracking-widest text-sm uppercase">Electrical Works</h1>
            <div className="w-12 h-0.5 bg-orange-500"></div>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tight leading-tight">
            Complex Process <br className="hidden md:block"/> Electrical Installations
          </h2>
          <p className="text-slate-300 text-lg md:text-xl font-light leading-relaxed max-w-3xl mx-auto">
            GOUNA specializes in highly complex electrical installations, offering solutions for high, medium, and low voltages. With our competent personnel, we ensure efficient project management that is on-time, within budget, and strictly compliant with international industry standards.
          </p>
        </motion.div>
      </section>

      {/* 2. VISION & MISSION */}
      <section className="relative z-20 -mt-16 max-w-7xl mx-auto px-6 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Vision Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white p-10 md:p-12 shadow-xl border-t-4 border-orange-500 rounded-sm"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-slate-0 flex items-center justify-center rounded-full shrink-0">
                <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
              </div>
              <h3 className="text-2xl font-black text-slate-900 uppercase tracking-wide">Our Vision</h3>
            </div>
            <p className="text-slate-600 font-light leading-relaxed">
              GOUNA strives to be the best in its class by offering and providing electrical services with regard to the standard of workmanship and knowledge, safe working procedures, practices, and policies in the installation of quality apparatus.
            </p>
          </motion.div>

          {/* Mission Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white p-10 md:p-12 shadow-xl border-t-4 border-orange-500 rounded-sm"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-orange-50 flex items-center justify-center rounded-full shrink-0">
                <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h3 className="text-2xl font-black text-slate-900 uppercase tracking-wide">Our Mission</h3>
            </div>
            <p className="text-slate-600 font-light leading-relaxed">
              GOUNA is committed to providing the highest quality services exceeding our client's expectations. We shall continue to expand in equipment and facilities, and engage in training and certification programs to further serve customers with utmost excellence and professionalism.
            </p>
          </motion.div>

        </div>
      </section>

      {/* 3. CORE ELECTRICAL METHODOLOGY */}
      <section className="py-16 bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-orange-500 font-bold tracking-widest text-xs uppercase mb-2">Our Methodology</h3>
            <h4 className="text-3xl md:text-4xl font-black text-white">Core Electrical Services</h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {['Electrical Services', 'Procurement', 'Electrical Installation', 'Electrical Maintenance'].map((step, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex flex-col items-center text-center p-8 border border-slate-800 hover:border-orange-500 transition-colors rounded-sm group bg-slate-900"
              >
                <div className="w-12 h-12 rounded-full bg-slate-800 text-slate-400 group-hover:bg-orange-500 group-hover:text-white flex items-center justify-center font-black text-lg mb-6 transition-colors">
                  {index + 1}
                </div>
                <h5 className="text-lg font-bold uppercase tracking-wide">{step}</h5>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CONSOLIDATED TECHNICAL PORTFOLIO */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h3 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">Our Related Portfolio</h3>
              <p className="text-slate-500 font-light max-w-2xl">
                Comprehensive electrical engineering solutions, consolidated for efficient project execution. From high-voltage substations to precision instrumentation.
              </p>
            </div>
            <a 
                href="/Electrical-Profile.pdf" 
                download="Eletrical-Profile.pdf"
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 text-xs uppercase tracking-widest transition-colors shadow-lg shadow-orange-500/20 inline-block"
              >
                Download Full Electrical Profile PDF
              </a>
          </div>

          {/* Symmetrical 3-Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {[
              { 
                img: switchgearImg, 
                title: "Medium voltage switchgear", 
                desc: "Expert installation and maintenance of medium voltage switchgears for safe, reliable power control and circuit protection." 
              },
              { 
                img: transformersImg, 
                title: "Transformers", 
                desc: "Design, procurement, and installation of high-efficiency power and distribution transformers tailored to industrial needs." 
              },
              { 
                img: ringImg, 
                title: "Ring main unit (RMU)", 
                desc: "Deployment of robust Ring Main Units (RMU) for uninterrupted secondary power distribution and compact grid protection." 
              },
              { 
                img: electricalImg, 
                title: "Electrical Power Distribution/Substation", 
                desc: "Comprehensive construction, upgrading, and management of power distribution networks and high-capacity electrical substations." 
              },
              { 
                img: electricalPanelImg, 
                title: "Electrical panels (ATS, MDB, LVDB & Control Panels)", 
                desc: "Custom assembly and seamless integration of Automatic Transfer Switches, Main Distribution Boards, and advanced control panels." 
              },
              { 
                img: powerCableImg, 
                title: "Power Cables & Cable accessories", 
                desc: "Professional routing, laying, and termination of industrial-grade power cables, conduits, trays, and specialized accessories." 
              }
            ].map((service, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative h-80 group overflow-hidden bg-slate-900 rounded-sm shadow-md"
              >
                <img 
                  src={service.img} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-30" 
                />
                
                {/* Default Title */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 transition-opacity duration-300 group-hover:opacity-0">
                  <div className="bg-white p-4 border-l-4 border-orange-500">
                    <h4 className="text-slate-900 font-bold leading-tight">{service.title}</h4>
                  </div>
                </div>

                {/* Hover Reveal Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-center items-center text-center opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  <h4 className="text-white font-bold text-xl mb-3">{service.title}</h4>
                  <p className="text-slate-300 text-sm font-light leading-relaxed">{service.desc}</p>
                </div>

              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* 5. CALL TO ACTION BANNER */}
      <section className="py-16 bg-orange-500 text-center">
        <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight mb-2">Need Electrical Solutions?</h3>
            <p className="text-orange-100 font-light">Consult with our certified electrical engineers today.</p>
          </div>
          <Link to="/contact" className="bg-white text-orange-600 hover:bg-slate-900 hover:text-white font-bold py-4 px-10 text-sm uppercase tracking-widest transition-colors shadow-lg shrink-0">
            Find Solution
          </Link>
        </div>
      </section>

    </div>
  );
}