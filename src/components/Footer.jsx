import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

import gounaLogo from '../assets/logo.png';
import visionLogo from '../assets/footer_vision.png';

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-gray-200 pt-16 pb-8 overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        viewport={{ once: true }} /* Para isang beses lang mag-animate */
        className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12"
      >
        
        {/* Column 1: Logo & Contact Info */}
        <div className="flex flex-col gap-6">
          <Link to="/" className="flex items-center gap-3">
            <img 
              src={gounaLogo} 
              alt="Gouna Company Logo" 
              className="h-12 w-auto object-contain" 
            />
            <span className="text-3xl font-black tracking-widest bg-linear-to-r from-orange-600 to-orange-400 bg-clip-text text-transparent">
              GOUNA
            </span>
          </Link>
          <div className="text-sm text-slate-600 leading-relaxed">
            <p>Building No: 3960,</p>
            <p>Secondary No: 7508,</p>
            <p>Postal Code: 32415,</p>
            <p>King Abdul Aziz Rd,</p>
            <p>Street, Al Badi District,</p>
            <p>Dammam, Kingdom of Saudi Arabia</p>
            <br />
            <p className="font-bold text-slate-800">+966 13 8333668</p>
          </div>
        </div>

        {/* Column 2: Navigation */}
        <div>
          <h3 className="text-lg font-bold text-slate-900 mb-6">Navigation</h3>
          <ul className="flex flex-col gap-3 text-sm text-slate-600">
            <li><Link to="/" className="hover:text-orange-500 transition-colors">Home</Link></li>
            <li><Link to="/about" className="hover:text-orange-500 transition-colors">About Us</Link></li>
            <li><Link to="/services" className="hover:text-orange-500 transition-colors">Services</Link></li>
            <li><Link to="/projects" className="hover:text-orange-500 transition-colors">Projects</Link></li>
            <li><Link to="/careers" className="hover:text-orange-500 transition-colors">Careers</Link></li>
            <li><Link to="/contact" className="hover:text-orange-500 transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        {/* Column 3: Services */}
        <div>
          <h3 className="text-lg font-bold text-slate-900 mb-6">Services</h3>
          <ul className="flex flex-col gap-3 text-sm text-slate-600">
            <li><Link to="/services/marine" className="hover:text-orange-500 transition-colors">Marine Services</Link></li>
            <li><Link to="/services/mechanical" className="hover:text-orange-500 transition-colors">Mechanical Works</Link></li>
            <li><Link to="/services/electrical" className="hover:text-orange-500 transition-colors">Electrical Systems</Link></li>
            <li><Link to="/services/civil" className="hover:text-orange-500 transition-colors">Civil Construction</Link></li>
          </ul>
        </div>

        {/* Column 4: Vision 2030 */}
        <div className="flex items-center justify-center lg:justify-end">
          <img 
            src={visionLogo} 
            alt="Saudi Vision 2030" 
            className="h-50 w-auto object-contain" 
          />
        </div>

      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-gray-200 text-center text-sm text-slate-500"
      >
        <p>Copyright © 2026 - Gouna - Powered by Cyangits</p>
      </motion.div>
    </footer>
  );
}