import {motion} from 'framer-motion';
import {Link} from 'react-router-dom';

import heroBg from '../assets/hero-bg.png';
import aboutMainImg from '../assets/civil.png'; 
import aboutSubImg from '../assets/t2.png';

import project1Img from '../assets/project1.png';
import project2Img from '../assets/project-2.png';
import project3Img from '../assets/project-3.png';
import project4Img from '../assets/project-4.png';

import careerMainImg from '../assets/m2.png';
import careerSubImg from '../assets/t5.jpg';

import partner1 from '../assets/c-1.png';
import partner2 from '../assets/c-2.png';
import partner3 from '../assets/c-3.png';
import partner4 from '../assets/c-4.png';
import partner5 from '../assets/c-5.png';
import partner6 from '../assets/c-6.png';
import partner7 from '../assets/c-7.png';
import partner8 from '../assets/c-8.png';
import partner9 from '../assets/c-9.png';

export default function Home() {
    return (
        <div className="flex flex-col min-h-screen">

            {/* Hero Section */}
            <section className="relative h-[-85vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img 
                    src={heroBg}
                    alt="Gouna Industrial Background"
                    className="w-full h-full object-cover" 
                    />
                    <div className="absolute inset-0 bg-slate-900/70"></div>
                </div>

                {/* Hero Text Content */}
                <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-16">
                    <motion.p
                    initial={{opacity: 0, y: -20}}
                    animate={{opacity: 1, y: 0}}
                    transition={{duration: 0.5}}
                    className="text-orange-500 font-bold tracking-[0.2em] text-sm md:text-base uppercase mb-4"
                    >
                        Precision. Quality. Safety
                    </motion.p>

                    <motion.h1 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight drop-shadow-lg"
                    >
                        Engineering <br/>
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-400 to-orange-600">
                        Excellence
                        </span>
                    </motion.h1>

                    <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.7, delay: 0.4 }}
                        className="text-slate-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light"
                    >
                        Specialized in industrial piping, fitting, insulation, high voltage installations, and comprehensive civil works in Saudi Arabia.
                    </motion.p>

                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center mb-15"
                    >
                        <Link to="/services" className="bg-orange-600 hover:bg-orange-500 text-white px-8 py-4 rounded font-bold transition-all shadow-lg hover:shadow-orange-500/30">
                        EXPLORE OUR SERVICES
                        </Link>
                        <Link to="/contact" className="bg-transparent border-2 border-white hover:bg-white hover:text-slate-900 text-white px-8 py-4 rounded font-bold transition-all">
                        CONTACT US
                        </Link>
                    </motion.div>
                </div>
            </section>
            
            {/* About Snippet Section */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]"></div>

                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">

                    {/* Left; Text Content */}
                    <motion.div
                    initial={{opacity: 0, y: 30}}
                    whileInView={{opacity: 1, y: 0}}
                    viewport={{once: true}}
                    transition={{duration: 0.6}}
                    className="relative"
                    >
                        <div className="absolute top-0 -left-6 w-1 h-full bg-orange-500 hidden md:block"></div>

                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-12 h-0.5 bg-orange-500"></div>
                            <h2 className="text-orange-500 font-bold tracking-[0.2em] text-xs uppercase">About Gouna</h2>
                        </div>

                        <h3 className="text-4xl md:text-5xl font-black text-slate-950 mb-6 leading-[1.1]">
                            Pioneering the Future of{" "}
                            <span className="text-transparent bg-clip-text bg-linear-to-r from-slate-900 to-slate-500">
                                Industrial Engineering
                            </span>
                        </h3>

                        <p className="text-slate-600 leading-relaxed mb-8 font-light text-lg">
                            Established with a vision to deliver unparalleled engineering solutions, 
                            Gouna Company Limited stands at the forefront of industrial and commercial development in Saudi Arabia. 
                            We merge cutting-edge technology with rigorous quality control to redefine industry standards.
                        </p>

                        {/* Stats Row */}
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-10 py-6 border-y border-slate-100">
                            <div>
                                <h4 className="text-3xl font-black text-slate-900 mb-1">10<span className="text-orange-500">+</span></h4>
                                <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Years Active</p>
                            </div>
                            <div>
                                <h4 className="text-3xl font-black text-slate-900 mb-1">150<span className="text-orange-500">+</span></h4>
                                <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Projects Done</p>
                            </div>
                            <div className="hidden md:block">
                                <h4 className="text-3xl font-black text-slate-900 mb-1">100<span className="text-orange-500">%</span></h4>
                                <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Commitment</p>
                            </div>
                        </div>

                        <Link to="/about" className="group inline-flex items-center gap-3 text-sm font-bold text-slate-900 uppercase tracking-widest hover:text-orange-500 transition-colors">
                            Discover Our Story
                            <span className="w-8 h-0.5 bg-slate-900 group-hover:bg-orange-500 transition-colors"></span>
                        </Link>
                    </motion.div>

                    {/* Right: Modern Overlapping Image Composition */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="relative lg:h-150 flex items-center justify-center mt-12 lg:mt-0"
                    >
                        <div className="w-4/5 h-100 lg:h-125 bg-slate-900 rounded-sm relative z-10 shadow-2xl overflow-hidden ml-auto">
                        <img 
                            src={aboutMainImg} 
                            alt="Gouna Industrial Facility" 
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                        />
                        </div>
                        <div className="absolute -bottom-5 lg:bottom-10 left-0 w-2/3 lg:w-3/5 h-50 lg:h-62.5 bg-white p-2 shadow-2xl z-20">
                        <img 
                            src={aboutSubImg} 
                            alt="Gouna Engineers" 
                            className="w-full h-full object-cover"
                        />
                        </div>
                        <div className="absolute -top-6 -right-6 w-32 h-32 bg-[radial-gradient(#f97316_2px,transparent_2px)] bg-size-16px_16px] opacity-20 z-0 hidden md:block"></div>
                    </motion.div>
                </div>
            </section>

            {/* Services Snippet Section */}
            <section className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-6">

                    {/* Section Heading & View all link */}
                    <motion.div
                    initial={{opacity: 0, y: 20}}
                    whileInView={{opacity: 1, y: 0}}
                    viewport={{once: true}}
                    transition={{duration: 0.6}}
                    className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
                    >
                        <div>
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-0.5 bg-orange-500"></div>
                                <h2 className="text-orange-500 font-bold tracking-widest text-xs uppercase">Our Expertise</h2>
                            </div>
                            <h3 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
                                Comprehensive <br className="hidden md:block" /> Industrial Solutions
                            </h3>
                        </div>

                        <Link to="/services"  className="group hidden md:inline-flex items-center gap-3 text-sm font-bold text-slate-900 uppercase tracking-widest hover:text-orange-500 transition-colors pb-2">
                            View All Services
                            <span className="w-8 h-0.5 bg-slate-900 group-hover:bgr-orange-500 transition-colors"></span>
                        </Link>
                    </motion.div>

                    {/* Premium Service Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">

                        {/* Card 1: Marine Services */}
                        <motion.div
                        initial={{opacity: 0, y: 30}}
                        whileInView={{opacity: 1, y: 0}}
                        viewport={{once: true}}
                        transition={{duration: 0.5, delay: 0.1}}
                        className="group bg-white p-8 lg:p-12 relative overflow-hidden border border-slate-200 hover:border-orange-500 transition-all duration-500 hover:shadow-2xl"
                        >
                            <div className="absolute top-0 left-0 w-0 h-1 bg-orange-500 group-hover:w-full transition-all duration-700 ease-out"></div>

                            <div className="w-16 h-16 bg-slate-50 rounded-sm flex items-center justify-center mb-8 grou-hover:bg-orange-50 transition-colors duration-500">
                                <svg className="w-8 h-8 text-slate-700 group-hover:text-orange-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v12m-6-4a6 6 0 1012 0m-6-16a2 2 0 110 4 2 2 0 010-4zm-4 8h8" />
                                </svg>
                            </div>

                            <h4 className="text-2xl font-black text-slate-900 mb-4">Marine Services</h4>
                            <p className="text-slate-600 font-light leading-relaxed mb-8 h-24 lg:h-20">
                                Comprehensive marine engineering, offshore maintenance, and logistical support ensuring optimal maritime operations.
                            </p>

                            <Link to="/services/marine" className="inline-flex items-center text-sm font-bold text-slate-900 group:hover-text-orange-600 uppercase tracking-widest transition-colors">
                                Read More
                                <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                            </Link>
                        </motion.div>

                        {/* Card 2: Mechanical Works */}
                        <motion.div 
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="group bg-white p-8 lg:p-12 relative overflow-hidden border border-slate-200 hover:border-orange-500 transition-all duration-500 hover:shadow-2xl"
                            >
                            <div className="absolute top-0 left-0 w-0 h-1 bg-orange-500 group-hover:w-full transition-all duration-700 ease-out"></div>
                            
                            <div className="w-16 h-16 bg-slate-50 rounded-sm flex items-center justify-center mb-8 group-hover:bg-orange-50 transition-colors duration-500">
                                <svg className="w-8 h-8 text-slate-700 group-hover:text-orange-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>

                            <h4 className="text-2xl font-black text-slate-900 mb-4">Mechanical Works</h4>
                            <p className="text-slate-600 font-light leading-relaxed mb-8 h-24 lg:h-20">
                                Precision industrial piping, fabrication, and heavy equipment installation executed to strict international standards.
                            </p>
                            
                            <Link to="/services/mechanical" className="inline-flex items-center text-sm font-bold text-slate-900 group-hover:text-orange-600 uppercase tracking-widest transition-colors">
                                Read More
                                <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                            </Link>
                        </motion.div>

                        {/* Card 3: Electrical Systems */}
                        <motion.div 
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="group bg-white p-8 lg:p-12 relative overflow-hidden border border-slate-200 hover:border-orange-500 transition-all duration-500 hover:shadow-2xl"
                            >
                            <div className="absolute top-0 left-0 w-0 h-1 bg-orange-500 group-hover:w-full transition-all duration-700 ease-out"></div>
                            
                            <div className="w-16 h-16 bg-slate-50 rounded-sm flex items-center justify-center mb-8 group-hover:bg-orange-50 transition-colors duration-500">
                                {/* Lightning SVG Icon */}
                                <svg className="w-8 h-8 text-slate-700 group-hover:text-orange-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>

                            <h4 className="text-2xl font-black text-slate-900 mb-4">Electrical Systems</h4>
                            <p className="text-slate-600 font-light leading-relaxed mb-8 h-24 lg:h-20">
                                Robust high-voltage installations, system integrations, and compliance-driven electrical safety solutions.
                            </p>
                            
                            <Link to="/services/electrical" className="inline-flex items-center text-sm font-bold text-slate-900 group-hover:text-orange-600 uppercase tracking-widest transition-colors">
                                Read More
                                <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                            </Link>
                        </motion.div>

                        {/* Card 4: Civil Construction */}
                        <motion.div 
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="group bg-white p-8 lg:p-12 relative overflow-hidden border border-slate-200 hover:border-orange-500 transition-all duration-500 hover:shadow-2xl"
                            >
                            <div className="absolute top-0 left-0 w-0 h-1 bg-orange-500 group-hover:w-full transition-all duration-700 ease-out"></div>
                            
                            <div className="w-16 h-16 bg-slate-50 rounded-sm flex items-center justify-center mb-8 group-hover:bg-orange-50 transition-colors duration-500">
                                <svg className="w-8 h-8 text-slate-700 group-hover:text-orange-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                </svg>
                            </div>

                            <h4 className="text-2xl font-black text-slate-900 mb-4">Civil Construction</h4>
                            <p className="text-slate-600 font-light leading-relaxed mb-8 h-24 lg:h-20">
                                Full-scale civil engineering works, infrastructure development, and structural integrity management.
                            </p>
                            
                            <Link to="/services/civil" className="inline-flex items-center text-sm font-bold text-slate-900 group-hover:text-orange-600 uppercase tracking-widest transition-colors">
                                Read More
                                <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Projects Snippet Section */}
            <section className="py-24 bg-slate-950 text-white relative border-t border-slate-900">
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                
                {/* Section Heading & 'View All' Link */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
                >
                    <div>
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-0.5 bg-orange-500"></div>
                        <h2 className="text-orange-500 font-bold tracking-widest text-xs uppercase">Our Portfolio</h2>
                    </div>
                    <h3 className="text-4xl md:text-5xl font-black leading-tight text-white">
                        Featured <br className="hidden md:block"/> Projects
                    </h3>
                    </div>
                    
                    <Link to="/projects" className="group hidden md:inline-flex items-center gap-3 text-sm font-bold text-white uppercase tracking-widest hover:text-orange-500 transition-colors pb-2">
                    Explore All Projects
                    <span className="w-8 h-0.5 bg-white group-hover:bg-orange-500 transition-colors"></span>
                    </Link>
                </motion.div>

                {/* Projects Grid (3 Columns) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                    
                    {/* Project 1 */}
                    <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="group relative h-96 bg-slate-900 overflow-hidden cursor-pointer"
                    >
                    <img 
                        src={project1Img} 
                        alt="Offshore Pipeline Installation" 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-900/40 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-500"></div>
                    
                    <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        <p className="text-orange-500 font-bold text-xs uppercase tracking-widest mb-2">Marine Services</p>
                        <h4 className="text-2xl font-bold text-white mb-4">Salvage and Other Underwate Operations</h4>
                        
                        <Link to="/services/marine" className="w-10 h-10 bg-orange-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 hover:bg-orange-600 cursor-pointer">
                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                        </Link>

                    </div>
                    </motion.div>

                    {/* Project 2 */}
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="group relative h-96 bg-slate-900 overflow-hidden cursor-pointer" 
                        >
                        <img 
                            src={project2Img} 
                            alt="High Voltage Substation" 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-100"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-900/40 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-500"></div>
                        
                        <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                            <p className="text-orange-500 font-bold text-xs uppercase tracking-widest mb-2">Electrical Systems</p>
                            <h4 className="text-2xl font-bold text-white mb-4">Transformer System Installion</h4>
                            
                            <Link to="/services/electrical" className="w-10 h-10 bg-orange-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 hover:bg-orange-600 cursor-pointer">
                                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                            </Link>

                        </div>
                        </motion.div>

                        {/* Project 3 */}
                        <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="group relative h-96 bg-slate-900 overflow-hidden cursor-pointer"
                        >
                        <img 
                            src={project3Img} 
                            alt="Industrial Plant Fabrication" 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-100"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-900/40 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-500"></div>
                        
                        <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                            <p className="text-orange-500 font-bold text-xs uppercase tracking-widest mb-2">Mechanical Works</p>
                            <h4 className="text-2xl font-bold text-white mb-4">Industrial Plant Fabrication</h4>
                            
                            <Link to="/services/mechanical" className="w-10 h-10 bg-orange-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 hover:bg-orange-600 cursor-pointer">
                                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                            </Link>

                        </div>
                        </motion.div>

                        {/* Project 4 */}
                        <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="group relative h-96 bg-slate-900 overflow-hidden cursor-pointer"
                        >
                        <img 
                            src={project4Img} 
                            alt="Industrial Plant Fabrication" 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-100"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-900/40 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-500"></div>
                        
                        <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                            <p className="text-orange-500 font-bold text-xs uppercase tracking-widest mb-2">Civil Construction</p>
                            <h4 className="text-2xl font-bold text-white mb-4">Pull Trust Anchor</h4>
                            
                            <Link to="/services/civil" className="w-10 h-10 bg-orange-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 hover:bg-orange-600 cursor-pointer">
                                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                            </Link>

                        </div>
                        </motion.div>

                    </div>
                    
                    {/* Mobile View All Link */}
                    <div className="mt-12 text-center md:hidden">
                        <Link to="/projects" className="inline-block border-2 border-orange-500 text-orange-500 font-bold py-3 px-8 text-sm tracking-widest uppercase hover:bg-orange-500 hover:text-white transition-colors">
                        Explore All Projects
                        </Link>
                    </div>

                    </div>
                </section>

                {/* Career Snippet Section */}
                <section className="py-24 bg-white relative overflow-hidden">
                    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-0.5 bg-orange-500"></div>
                    <h2 className="text-orange-500 font-bold tracking-widest text-xs uppercase">Join Our Team</h2>
                    </div>
                    
                    <h3 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 leading-tight">
                    Build Your Career With <br className="hidden md:block"/>
                    <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-500 to-orange-400">
                        Purpose
                    </span>
                    </h3>
                    
                    <p className="text-slate-600 leading-relaxed mb-8 font-light text-lg">
                    At Gouna Company Limited, we believe that our greatest asset is our people. We are always looking for driven, innovative, and safety-conscious professionals to join our growing industrial family.
                    </p>
                    
                    <ul className="flex flex-col gap-4 mb-10 text-sm font-bold text-slate-700">
                    <li className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center">
                        <svg className="w-4 h-4 text-orange-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                        </div>
                        Competitive Compensation & Benefits
                    </li>
                    <li className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center">
                        <svg className="w-4 h-4 text-orange-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                        </div>
                        Continuous Learning & Career Growth
                    </li>
                    <li className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center">
                        <svg className="w-4 h-4 text-orange-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                        </div>
                        World-Class Health & Safety Standards
                    </li>
                    </ul>

                    <Link to="/careers" className="group inline-flex items-center gap-3 bg-slate-900 hover:bg-orange-500 text-white font-bold py-4 px-8 rounded-sm transition-all duration-300 shadow-xl hover:shadow-orange-500/30 uppercase tracking-widest text-sm">
                    View Open Positions
                    <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                    </Link>
                </motion.div>

                {/* Right: Images */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="relative mt-12 lg:mt-0 flex items-center justify-center"
                    >
                        {/* Main Large Image */}
                            <div className="w-4/5 h-96 bg-slate-900 rounded-sm relative z-10 shadow-lg ml-auto overflow-hidden">
                            <img 
                                src={careerMainImg} 
                                alt="Gouna Engineering Team" 
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                            />
                            </div>

                            {/* Secondary Small Overlapping Image */}
                            <div className="absolute -bottom-8 left-0 w-3/5 h-48 bg-white p-2 shadow-2xl z-20">
                            <img 
                                src={careerSubImg} 
                                alt="Gouna Career Opportunities" 
                                className="w-full h-full object-cover"
                            />
                            </div>
                        <div className="absolute -top-10 -right-10 w-48 h-48 bg-orange-50 rounded-full z-0 opacity-80 hidden md:block"></div>
                </motion.div>
            </div>
        </section>

        {/* Partners Logo */}
        <section className="py-16 bg-white border-y border-slate-100 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 mb-10 text-center">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">
                Trusted by Industry Leaders
            </h3>
            </div>

            <div className="flex w-full overflow-hidden relative">
            
            <div className="absolute top-0 left-0 w-32 h-full bg-linear-to-r from-white to-transparent z-10 pointer-events-none"></div>
            <div className="absolute top-0 right-0 w-32 h-full bg-linear-to-l from-white to-transparent z-10 pointer-events-none"></div>
            <motion.div
                className="flex items-center w-max"
                animate={{ x: ["0%", "-50%"] }}
                transition={{ repeat: Infinity, ease: "linear", duration: 15 }}
            >
                <div className="flex items-center gap-16 md:gap-32 px-8 md:px-16">
              
              {/* --- SET 1: Original 9 Logos --- */}
              <img src={partner1} alt="Partner 1" className="h-16 w-auto object-contain shrink-0" />
              <img src={partner2} alt="Partner 2" className="h-16 w-auto object-contain shrink-0" />
              <img src={partner3} alt="Partner 3" className="h-16 w-auto object-contain shrink-0" />
              <img src={partner4} alt="Partner 4" className="h-16 w-auto object-contain shrink-0" />
              <img src={partner5} alt="Partner 5" className="h-16 w-auto object-contain shrink-0" />
              <img src={partner6} alt="Partner 6" className="h-16 w-auto object-contain shrink-0" />
              <img src={partner7} alt="Partner 7" className="h-16 w-auto object-contain shrink-0" />
              <img src={partner8} alt="Partner 8" className="h-16 w-auto object-contain shrink-0" />
              <img src={partner9} alt="Partner 9" className="h-16 w-auto object-contain shrink-0" />

              {/* --- SET 2: Duplicate 9 Logos --- */}
              <img src={partner1} alt="Partner 1" className="h-16 w-auto object-contain shrink-0" />
              <img src={partner2} alt="Partner 2" className="h-16 w-auto object-contain shrink-0" />
              <img src={partner3} alt="Partner 3" className="h-16 w-auto object-contain shrink-0" />
              <img src={partner4} alt="Partner 4" className="h-16 w-auto object-contain shrink-0" />
              <img src={partner5} alt="Partner 5" className="h-16 w-auto object-contain shrink-0" />
              <img src={partner6} alt="Partner 6" className="h-16 w-auto object-contain shrink-0" />
              <img src={partner7} alt="Partner 7" className="h-16 w-auto object-contain shrink-0" />
              <img src={partner8} alt="Partner 8" className="h-16 w-auto object-contain shrink-0" />
              <img src={partner9} alt="Partner 9" className="h-16 w-auto object-contain shrink-0" />
            </div>
          </motion.div>
        </div>
      </section>

        {/* Contact Snippet Section*/}
            <section className="py-24 bg-slate-950 relative overflow-hidden flex items-center justify-center min-h-125">
                    <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute -top-32 -left-32 w-96 h-96 bg-orange-600 rounded-full mix-blend-screen blur-3xl opacity-20 animate-pulse"></div>
                    <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-slate-500 rounded-full mix-blend-screen blur-3xl opacity-20"></div>
                    
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-64 bg-orange-500 rounded-full mix-blend-screen blur-3xl opacity-10"></div>
                    </div>

                    <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
                    
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="w-16 h-16 mx-auto mb-8 bg-orange-500 rounded-sm flex items-center justify-center shadow-lg shadow-orange-500/20">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                        </div>

                        <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tight">
                        Ready to Start Your Next Project?
                        </h2>
                        
                        <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto font-light leading-relaxed">
                        Partner with Gouna Company Limited for world-class industrial engineering, marine services, and construction solutions. Let's build the future together.
                        </p>
                        
                        <Link to="/contact" className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-10 text-sm uppercase tracking-widest transition-all duration-300 shadow-xl hover:shadow-orange-500/40 hover:-translate-y-1">
                        Get in Touch Today
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}