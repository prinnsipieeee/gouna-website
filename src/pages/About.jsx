import {Link} from 'react-router-dom';
import {motion} from 'framer-motion';

import aboutMainImg from '../assets/civil.png'
import aboutSubImg from '../assets/second2.png'

export default function About() {
  return(
    <div className="flex flex-col min-h-screen bg-white">

      {/* Section 1 */}
      <section className="pt-32 pb-24 max-2-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        <motion.div
          initial={{ opacity: 0, x: -30}}
          animate={{ opacity: 1, x: 0}}
          transition={{duration: 0.6}}
          className="relative h-96 md:h-120 flex items-center justify-center"
        >
          {/* Main Image */}
          <div className="w-4/5 h-80 md:h-96 bg-slate-900 rounded-sm relative z-10 shadow-2xl mr-auto overflow-hidden border border-slate-800">
            <img 
              src={aboutMainImg} 
              alt="Gouna Main Construction" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>

          {/* Second Image */}
          <div className="absolute -bottom-8 right-0 w-3/5 h-48 md:h-64 bg-white p-2 shadow-2xl z-20">
            <img 
              src={aboutSubImg} 
              alt="Gouna Secondary View"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="absolute -top-10 -left-10 w-48 h-48 bg-orange-50 rounded-full z-0 opacity-80 hidden md:bloack"></div>
        </motion.div>

        <motion.div
          initial={{opacity: 0, x: 30}}
          animate={{opacity: 1, x: 0}}
          transition={{duration: 0.6, delay: 0.2}}
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-0.5 bg-orange-500"></div>
            <h2 className="text-orange-500 font-bold tracking-widest text-xs uppercase">About Us</h2>
          </div>

          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 leading-tight tracking-tight">
            Your Trusted Business Partner in <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-500 to-orange-400">Saudi Arabia</span>
          </h1>
          <p className="text-slate-600 font-light leading-relaxed mb-8 text-lg">
            GOUNA COMPANY Limited is a member of a dynamic and diversified Group of the following manufacturing companies. We are committed to excellence in all major Supplying & Contracting Business related to Civil, Mechanical & Electrical Engineering Works.
          </p>

          <div className="bg-slate-50 p-6 border-l-4 border-orange-500 rounded-r-sm shadow-sm">
            <h3 className="font-bold text-slate-900 mb-4 uppercase tracking-widest text-xs">Our Group Affiliations:</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-orange-500 mt-1">▪</span>
                <div>
                  <span className="font-bold text-slate-700 block">Aluminium Product Company (ALUPCO)</span>
                  <a href="https://alupco.com" target="_blank" rel="noreferrer" className="text-sm text-slate-500 hover:text-orange-500 transition-colors">alupco.com</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange-500 mt-1">▪</span>
                <div>
                  <span className="font-bold text-slate-700 block">Trading And Industrial Group (TIG)</span>
                  <a href="https://tig.sa" target="_blank" rel="noreferrer" className="text-sm text-slate-500 hover:text-orange-500 transition-colors">tig.sa</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange-500 mt-1">▪</span>
                <div>
                  <span className="font-bold text-slate-700 block">TIG-Manufacturing Arabia Ltd. (TMAL)</span>
                  <a href="https://tmal.com" target="_blank" rel="noreferrer" className="text-sm text-slate-500 hover:text-orange-500 transition-colors">tmal.com</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange-500 mt-1">▪</span>
                <div>
                  <span className="font-bold text-slate-700 block">TorqLite Arabia</span>
                  <a href="https://torqlite.com" target="_blank" rel="noreferrer" className="text-sm text-slate-500 hover:text-orange-500 transition-colors">torqlite.com</a>
                </div>
              </li>
            </ul>
          </div>
        </motion.div>
      </section>

      {/* Section 2 */}
      <section className="py-24 bg-slate-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#f97316_1px,transparent_1px)] bg-size-[20px_20px] opacity-5"></div>

        <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{opacity: 0, y: 30}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true}}
            transition={{duration: 0.6}}
            className="mb-16"
          >
            <svg className="w-12 h-12 text-orange-500 mx-auto mb-6 opacity-80" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" /></svg>
            <p className="text-2xl md:text-3xl font-light leading-relaxed text-slate-300 max-w-3xl mx-auto">
              "Successful planning, meticulous execution, innovative performance, high quality, and great credibility are the standards that enhance our leadership."
            </p>
          </motion.div>

          {/* Core Values Grid */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { title: "Quality", icon: "M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" },
              { title: "Enthusiasm", icon: "M13 10V3L4 14h7v7l9-11h-7z" },
              { title: "Innovation", icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" },
              { title: "Partnership", icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" }
            ].map((value, index) => (
              <div key={index} className="flex flex-col items-center bg-slate-900 p-8 border border-slate-800 rounded-sm hover:border-orange-500 transition-colors group">
                <svg className="w-10 h-10 text-slate-500 group-hover:text-orange-500 mb-4 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d={value.icon}></path>
                </svg>
                <span className="font-bold text-white tracking-wide">{value.title}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section 3 */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true}}
            transition={{duration: 0.6}}
            className="text-center mb-16"
          >
            <h2 className="text-orange-500 font-bold tracking-widest text-xs uppercase mb-4">Download Our Profiles</h2>
            <h3 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
              Explore Our Expertise <br className="hidden md:block"/> & Technical Capabilities
            </h3>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* Card 1 */}
            <motion.div
              initial={{ opacity: 0, y: 30}}
              whileInView={{ opacity: 1, y: 0}}
              viewport={{once: true}}
              transition={{duration: 0.5, delay: 0.1 }}
              className="bg-white p-8 md:p-10 borde border-slate-200 flex gap-6 hover:shadow-xl transition-shadow group"
            >
              <div className="shrink-0">
                <svg className="w-12 h-12 text-slate-400 group-hover:text-orange-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v12m-6-4a6 6 0 1012 0m-6-16a2 2 0 110 4 2 2 0 010-4zm-4 8h8" /></svg>
              </div>
              <div className="flex flex-col h-full">
                <h4 className="text-2xl font-bold text-slate-900 mb-3">Marine Services</h4>
                <p className="text-slate-600 font-light mb-8 grow">
                  Specialized in underwater salvage, wreck removal, and hydrographic surveys. Download our full technical profile.
                </p>
                <div className="flex items-center gap-6 mt-auto">
                  <a 
                    href="/Marine-Profile.pdf" 
                    download="Marine-Profile.pdf" 
                    className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2.5 px-6 text-xs uppercase tracking-widest transition-colors shadow-md inline-block cursor-pointer"
                  >
                    Download PDF
                  </a>
                  <Link to="/service/marine" className="text-orange-500 font-bold text-sm flex items-center hover:text-orange-600 transition-colors">
                    Read More <span className="ml-1 text-lg">→</span>
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Card 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white p-8 md:p-10 border border-slate-200 flex gap-6 hover:shadow-xl transition-shadow group"
            >
              <div className="shrink-0">
                <svg className="w-12 h-12 text-slate-400 group-hover:text-orange-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              </div>
              <div className="flex flex-col h-full">
                <h4 className="text-2xl font-bold text-slate-900 mb-3">Mechanical Works</h4>
                <p className="text-slate-600 font-light mb-8 grow">
                  Expert maintenance of static & rotating equipment, piping, and industrial fabrication. Get the detailed profile.
                </p>
                <div className="flex items-center gap-6 mt-auto">
                  <a 
                    href="/Mechanical-Profile.pdf" 
                    download="Mechanical-Profile.pdf" 
                    className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2.5 px-6 text-xs uppercase tracking-widest transition-colors shadow-md inline-block cursor-pointer"
                  >
                    Download PDF
                  </a>
                  <Link to="/services/mechanical" className="text-orange-500 font-bold text-sm flex items-center hover:text-orange-600 transition-colors">
                    Read More <span className="ml-1 text-lg">→</span>
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Card 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white p-8 md:p-10 border border-slate-200 flex gap-6 hover:shadow-xl transition-shadow group"
            >
              <div className="shrink-0">
                <svg className="w-12 h-12 text-slate-400 group-hover:text-orange-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <div className="flex flex-col h-full">
                <h4 className="text-2xl font-bold text-slate-900 mb-3">Electrical Systems</h4>
                <p className="text-slate-600 font-light mb-8 grow">
                  High voltage installations, solar power systems, and industrial instrumentation. View our capability statement.
                </p>
                <div className="flex items-center gap-6 mt-auto">
                  <a 
                    href="/Electrrical-Profile.pdf" 
                    download="Electrical-Profile.pdf" 
                    className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2.5 px-6 text-xs uppercase tracking-widest transition-colors shadow-md inline-block cursor-pointer"
                  >
                    Download PDF
                  </a>
                  <Link to="/services/electrical" className="text-orange-500 font-bold text-sm flex items-center hover:text-orange-600 transition-colors">
                    Read More <span className="ml-1 text-lg">→</span>
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Card 4 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-white p-8 md:p-10 border border-slate-200 flex gap-6 hover:shadow-xl transition-shadow group"
            >
              <div className="shrink-0">
                <svg className="w-12 h-12 text-slate-400 group-hover:text-orange-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
              </div>
              <div className="flex flex-col h-full">
                <h4 className="text-2xl font-bold text-slate-900 mb-3">Civil Construction</h4>
                <p className="text-slate-600 font-light mb-8 grow">
                  Comprehensive civil works, structural engineering, and MEP fit-outs. Download the civil portfolio.
                </p>
                <div className="flex items-center gap-6 mt-auto">
                  <a 
                    href="/Civil-Profile.pdf" 
                    download="Civil-Profile.pdf" 
                    className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2.5 px-6 text-xs uppercase tracking-widest transition-colors shadow-md inline-block cursor-pointer"
                  >
                    Download PDF
                  </a>
                  <Link to="/services/civil" className="text-orange-500 font-bold text-sm flex items-center hover:text-orange-600 transition-colors">
                    Read More <span className="ml-1 text-lg">→</span>
                  </Link>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
}