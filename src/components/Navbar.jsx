import {Link} from 'react-router-dom';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import gounaLogo from '../assets/logo.png';

export default function Navbar(){

    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const closeMenu = () => setIsMobileMenuOpen(false);

    return(
        <header className="w-full sticky z-50 shadow-md">
            <div className="bg-slate-900 text-slate-300 text-xs py-2 px-6 flex justify-center items-center md:flex">
                <div className="flex gap-4 tracking-wider">
                    <span>GOUNA COMPANY LIMITED</span>
                    <span className="text-slate-500"></span>\
                    <span dir='rtl' className="font-arabic">شركة جونا المحدودة</span>
                </div>
                <div className="flex gap-6">
                    <a href="tel:+966138333668" className="hover:text-orange-500 transition-colors flex items-center gap-2">
                        📞 +966 13 8333668
                    </a>
                    <a href="mailto:info@gouna.com.sa" className="hover:text-orange-500 transition-colors flex items-center gap-2">
                        ✉️ info@gouna.com.sa
                    </a>
                </div>
            </div>

            {/* Main Navigation */}
            <nav className="bg-white px-6 py-4 flex justify-between items-center">

                <Link to="/" className="flex items-center gap-4">
                    <img 
                        src={gounaLogo} 
                        alt="Gouna Company Logo" 
                        className="h-10 w-auto object-contain" 
                    />
                    <span className="text-2xl font-black tracking-widest bg-linear-to-r from-orange-600 to-orange-400 bg-clip-text text-transparent">
                        GOUNA
                    </span>
                </Link>

                {/* Navigation Links */}
                <div className="hidden lg:flex items-center gap-8 text-sm font-bold text-slate-700">
                    <Link to="/" className="hover:text-orange-500 transition-colors">HOME</Link>
                    <Link to="/about" className="hover:text-orange-500 transition-colors">ABOUT</Link>

                    {/* Service Dropdown */}
                    <div className="relative group py-4">
                        <Link to="/services" className="hover:text-orange-500 transition-colors flex items-center gap-1">
                        SERVICES <span>▼</span>
                        </Link>
                        <div className="absolute top-full left-0 bg-white shadow-lg border-t-2 border-orange-500 w-56 opacity-0 invinsible group-hover:opacity-100 group-hover:visible transition-all duration-300 flex flex-col">
                            <Link to="/services/marine" className="px-4 py-3 hover:bg-orange-50 hover:text-orange-500 transition-colors border-b border-gray-100">Marine Services</Link>
                            <Link to="/services/mechanical" className="px-4 py-3 hover:bg-orange-50 hover:text-orange-500 transition-colors border-b border-gray-100">Mechanical Works</Link>
                            <Link to="/services/electrical" className="px-4 py-3 hover:bg-orange-50 hover:text-orange-500 transition-colors border-b border-gray-100">Electrical Systems</Link>
                            <Link to="/services/civil" className="px-4 py-3 hover:bg-orange-50 hover:text-orange-500 transition-colors">Civil Construction</Link>
                        </div>
                    </div>

                    <Link to="/projects" className="hover:text-orange-500 transition-colors">PROJECTS</Link>
                    <Link to="/careers" className="hover:text-orange-500 transition-colors">CAREERS</Link>
                    <Link to="/contact" className="hover:text-orange-500 transition-colors">CONTACT</Link>
                </div>

                {/* Action Button */}
                <div className="hidden lg:block">
                    <Link to="/contact" className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded text-sm font-bold transition-all shadow-md hover:shadow-lg">
                        GET A QUOTE
                    </Link>
                </div>

                {/* Mobile Hamburger Button */}
                <button 
                    className="md:hidden text-slate-900 focus:outline-none" 
                    onClick={() => setIsMobileMenuOpen(true)}
                >
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
                    </svg>
                </button>

                {/* Mobile Sidebar Overlay */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                    <>
                        {/* Cinematic Dark Backdrop */}
                        <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        onClick={closeMenu}
                        className="fixed inset-0 bg-slate-950/80 z-40 backdrop-blur-sm md:hidden"
                        ></motion.div>

                        {/* Slide-in Menu Panel */}
                        <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'tween', duration: 0.3, ease: 'easeInOut' }}
                        className="fixed top-0 right-0 h-full w-4/5 max-w-sm bg-slate-900 z-50 shadow-2xl flex flex-col md:hidden border-l border-slate-800"
                        >
                        {/* Sidebar Header & Close Button */}
                        <div className="flex justify-between items-center p-6 border-b border-slate-800">
                            <span className="text-orange-500 font-black tracking-widest text-lg">MENU</span>
                            <button 
                            onClick={closeMenu}
                            className="text-slate-400 hover:text-white transition-colors"
                            >
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                            </button>
                        </div>

                        {/* Sidebar Links */}
                        <div className="flex flex-col grow p-6 gap-6 overflow-y-auto">
                            <Link to="/" onClick={closeMenu} className="text-xl font-bold text-white hover:text-orange-500 transition-colors uppercase tracking-widest">Home</Link>
                            <Link to="/about" onClick={closeMenu} className="text-xl font-bold text-white hover:text-orange-500 transition-colors uppercase tracking-widest">About</Link>
                            <Link to="/services" onClick={closeMenu} className="text-xl font-bold text-white hover:text-orange-500 transition-colors uppercase tracking-widest">Services</Link>
                            <Link to="/projects" onClick={closeMenu} className="text-xl font-bold text-white hover:text-orange-500 transition-colors uppercase tracking-widest">Projects</Link>
                            <Link to="/careers" onClick={closeMenu} className="text-xl font-bold text-white hover:text-orange-500 transition-colors uppercase tracking-widest">Careers</Link>
                        </div>

                        {/* Sidebar Footer CTA */}
                        <div className="p-6 mt-auto">
                            <Link 
                            to="/contact" 
                            onClick={closeMenu}
                            className="block w-full text-center bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 text-sm uppercase tracking-widest transition-colors shadow-lg"
                            >
                            Get a Quote
                            </Link>
                        </div>
                        </motion.div>
                    </>
                    )}
                </AnimatePresence>
            </nav>
        </header>
    );
}