import { motion } from 'framer-motion';

import contactHeroImg from '../assets/contact.png';

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted!");
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-40 pb-32 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={contactHeroImg} alt="Contact Gouna" className="w-full h-full object-cover opacity-200" />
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
            <h1 className="text-orange-500 font-bold tracking-widest text-sm uppercase">Contact Us</h1>
            <div className="w-12 h-0.5 bg-orange-500"></div>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tight leading-tight">
            Let's Build Something <br className="hidden md:block"/> Great Together
          </h2>
          <p className="text-slate-300 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto">
            Reach out to our team of experts for inquiries, project proposals, or consultations. We are ready to provide high-quality engineering solutions for your next big project.
          </p>
        </motion.div>
      </section>

      {/* 2. MAIN CONTACT SECTION */}
      <section className="py-24 bg-white relative z-20 -mt-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="pt-4"
            >
              <h3 className="text-4xl font-black text-slate-900 mb-6">Get in Touch</h3>
              <p className="text-slate-500 font-light leading-relaxed mb-12">
                Gouna Company Ltd. is committed to providing consistent high quality and measurable services that meets our customers requirements. We achieve this by complying with international standards and aiming for continuous improvement through a comprehensive understanding of quality.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-orange-50 flex items-center justify-center rounded-sm shrink-0">
                    <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 mb-2">Address</h4>
                    <p className="text-slate-600 font-light text-sm leading-relaxed">
                      Building No: 3960, Secondary No: 7508, <br />
                      Postal Code: 32415, King Abdul Aziz Rd, <br />
                      Street, Al Badi District, <br />
                      Dammam, Kingdom of Saudi Arabia
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-orange-50 flex items-center justify-center rounded-sm shrink-0">
                    <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 mb-2">Phone</h4>
                    <p className="text-slate-600 font-light text-sm leading-relaxed">
                      +966 13 8333668
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-orange-50 flex items-center justify-center rounded-sm shrink-0">
                    <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 mb-2">Email</h4>
                    <p className="text-slate-600 font-light text-sm leading-relaxed">
                      info@gouna.com.sa
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-slate-50 p-8 md:p-12 shadow-xl border border-slate-100 rounded-sm relative"
            >
              <h3 className="text-2xl font-black text-slate-900 mb-2">Inquire About Our Services</h3>
              <p className="text-slate-500 text-sm font-light mb-8">Required fields are marked *</p>

              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <input 
                      type="text" 
                      placeholder="Your Name*" 
                      required
                      className="w-full bg-white border border-slate-200 text-slate-900 text-sm px-4 py-3.5 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors"
                    />
                  </div>
                  <div>
                    <input 
                      type="email" 
                      placeholder="Your Email*" 
                      required
                      className="w-full bg-white border border-slate-200 text-slate-900 text-sm px-4 py-3.5 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <select 
                      required
                      className="w-full bg-white border border-slate-200 text-slate-500 text-sm px-4 py-3.5 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors appearance-none"
                    >
                      <option value="" disabled selected>Choose a Service*</option>
                      <option value="marine">Marine Services</option>
                      <option value="mechanical">Mechanical Works</option>
                      <option value="electrical">Electrical Systems</option>
                      <option value="civil">Civil Construction</option>
                    </select>
                  </div>
                  <div>
                    <input 
                      type="text" 
                      placeholder="Website (Optional)" 
                      className="w-full bg-white border border-slate-200 text-slate-900 text-sm px-4 py-3.5 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <textarea 
                    rows="5"
                    placeholder="Project Details / Message*" 
                    required
                    className="w-full bg-white border border-slate-200 text-slate-900 text-sm px-4 py-3.5 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-10 text-sm uppercase tracking-widest transition-colors shadow-lg shadow-orange-500/20 w-full md:w-auto"
                >
                  Submit Inquiry
                </button>

              </form>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 3. LIVE MAP SECTION */}
      <section className="bg-slate-200 h-64 md:h-96 w-full relative">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114312.42811195657!2d50.007672228516594!3d26.447551066861213!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e49e623f95f4645%3A0xc3247c47d69b329c!2sDammam%20Saudi%20Arabia!5e0!3m2!1sen!2sph!4v1700000000000!5m2!1sen!2sph" 
          className="absolute inset-0 w-full h-full border-0"
          allowFullScreen="" 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Gouna Office Location"
        ></iframe>
      </section>

    </div>
  );
}