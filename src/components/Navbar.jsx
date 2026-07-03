import {Link} from 'react-router-dom';

import gounaLogo from '../assets/logo.png';

export default function Navbar(){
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
                {/* Logo Section */}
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
                        <Link className="hover:text-orange-500 transition-colors flex items-center gap-1">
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

                <button className="lg:hidden text-2xl text-slate-900">
                    ☰
                </button>
            </nav>
        </header>
    );
}