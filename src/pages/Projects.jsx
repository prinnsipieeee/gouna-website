import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';


import marine1 from '../assets/project1.png';
import marine2 from '../assets/harbour.png';
import marine3 from '../assets/vessels.png';
import marine4 from '../assets/project-1.png';
import marine5 from '../assets/aid.png';

import mechanical6 from '../assets/m1.png';
import mechanical7 from '../assets/m2.png';
import mechanical8 from '../assets/m3.png';
import mechanical9 from '../assets/m4.png';
import mechanical10 from '../assets/m5.png';

import electrical11 from '../assets/electrical2.png';
import electrical12 from '../assets/e2.png';
import electrical13 from '../assets/e3.png';
import electrical14 from '../assets/transformer.png';
import electrical15 from '../assets/e5.png';

import civil16 from '../assets/proj-warehouse.png';
import civil17 from '../assets/proj-commercial.png';
import civil18 from '../assets/proj-housing.png';
import civil19 from '../assets/proj-oil.png';
import civil20 from '../assets/proj-foundation.png';

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Marine', 'Mechanical', 'Electrical', 'Civil'];

  const projects = [
    // Marine (5)
    { id: 1, cat: 'Marine', title: 'Offshore Salvage', client: 'Oil Co.', img: marine1 },
    { id: 2, cat: 'Marine', title: 'Harbour Wall', client: 'Port Auth.', img: marine2 },
    { id: 3, cat: 'Marine', title: 'Vessel Repair', client: 'Marine Ind.', img: marine3 },
    { id: 4, cat: 'Marine', title: 'HWater Desalination and Electrical Plants', client: 'Govt.', img: marine4 },
    { id: 5, cat: 'Marine', title: 'Navigation Aid', client: 'Coast Guard', img: marine5 },
    // Mechanical (5)
    { id: 6, cat: 'Mechanical', title: 'Piping Setup', client: 'PetroChem', img: mechanical6 },
    { id: 7, cat: 'Mechanical', title: 'Plant Overhaul', client: 'Energy Corp', img: mechanical7 },
    { id: 8, cat: 'Mechanical', title: 'Valve Calibration', client: 'Refinery', img: mechanical8 },
    { id: 9, cat: 'Mechanical', title: 'Compressor Install', client: 'Manufacturing', img: mechanical9 },
    { id: 10, cat: 'Mechanical', title: 'Heat Exchanger', client: 'Chem Corp', img: mechanical10 },
    // Electrical (5)
    { id: 11, cat: 'Electrical', title: 'Substation Build', client: 'Power Grid', img: electrical11 },
    { id: 12, cat: 'Electrical', title: 'Earthing system', client: 'Commercial', img: electrical12 },
    { id: 13, cat: 'Electrical', title: 'Solar Array', client: 'Eco Tech', img: electrical13 },
    { id: 14, cat: 'Electrical', title: 'Transformer Setup', client: 'Utility Co', img: electrical14 },
    { id: 15, cat: 'Electrical', title: 'UPS System installation', client: 'Data Center', img: electrical15 },
    // Civil (5)
    { id: 16, cat: 'Civil', title: 'Warehouse', client: ' Oil Chemistry Industrial Company', img: civil16 },
    { id: 17, cat: 'Civil', title: 'Office Complex', client: 'C & P Company', img: civil17 },
    { id: 18, cat: 'Civil', title: 'Housing Dev', client: ' Star Builders Developer', img: civil18 },
    { id: 19, cat: 'Civil', title: 'Oil & Water Separator Pit', client: 'Saqco / Saudi Aramco', img: civil19 },
    { id: 20, cat: 'Civil', title: 'Foundation Works', client: 'Diriya Gate', img: civil20 },
  ];

  const filtered = filter === 'All' ? projects : projects.filter(p => p.cat === filter);

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-orange-500 font-bold tracking-widest text-xs uppercase mb-4">Our Track Record</h1>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900">Featured Projects</h2>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 text-sm font-bold uppercase tracking-widest transition-all ${filter === cat ? 'bg-orange-500 text-white shadow-lg' : 'bg-white text-slate-600 hover:bg-slate-100'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filtered.map(proj => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={proj.id}
                className="bg-white group overflow-hidden shadow-md hover:shadow-2xl transition-shadow flex flex-col h-full"
              >
                <div className="h-64 bg-slate-200 overflow-hidden">
                  <img src={proj.img} alt={proj.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="p-6 border-b-4 border-orange-500 flex flex-col grow">
                  <p className="text-orange-500 text-xs font-bold uppercase">{proj.cat}</p>
                  <h3 className="text-xl font-black text-slate-900 mt-1">{proj.title}</h3>
                  <p className="text-slate-500 text-sm font-light">Client: {proj.client}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* CALL TO ACTION BANNER */}
        <section className="mt-20 py-16 bg-orange-500 text-center">
          <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight mb-2">Ready to Start Your Project?</h3>
              <p className="text-orange-100 font-light">Consult with our engineering experts today.</p>
            </div>
            <Link 
              to="/contact" 
              className="bg-white text-orange-600 hover:bg-slate-900 hover:text-white font-bold py-4 px-10 text-sm uppercase tracking-widest transition-colors shadow-lg shrink-0"
            >
              Get a Quote
            </Link>
          </div>
        </section>
    </div>
  );
}