import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 top-0 left-0 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm' 
        : 'bg-white/80 backdrop-blur-sm border-b border-slate-100'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo / Brand */}
          <div className="flex-shrink-0">
            <a href="#home" className="text-xl font-bold tracking-wider bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent hover:from-orange-600 hover:to-orange-700 transition-all duration-300">
              MyPortfolio
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a 
                href="#home" 
                className="text-slate-600 hover:text-orange-500 px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 hover:-translate-y-0.5"
              >
                Home
              </a>
              <a 
                href="#about" 
                className="text-slate-600 hover:text-orange-500 px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 hover:-translate-y-0.5"
              >
                About
              </a>
              <a 
                href="#skills" 
                className="text-slate-600 hover:text-orange-500 px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 hover:-translate-y-0.5"
              >
                Skills
              </a>
              <a 
                href="#projects" 
                className="text-slate-600 hover:text-orange-500 px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 hover:-translate-y-0.5"
              >
                Projects
              </a>
              <a 
                href="https://t.me/sokcheamoa" 
                className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300 shadow-lg shadow-orange-500/25 hover:shadow-xl hover:-translate-y-0.5"
              >
                Contact Me
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              type="button" 
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-500 hover:text-orange-500 hover:bg-orange-50 focus:outline-none transition-all duration-300"
              aria-controls="mobile-menu" 
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {/* Icon when menu is closed */}
              <svg className={`${isOpen ? 'hidden' : 'block'} h-6 w-6`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              {/* Icon when menu is open */}
              <svg className={`${isOpen ? 'block' : 'hidden'} h-6 w-6`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`${isOpen ? 'block' : 'hidden'} md:hidden bg-white border-b border-slate-100 shadow-lg`} id="mobile-menu">
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          <a 
            href="#home" 
            onClick={() => setIsOpen(false)} 
            className="text-slate-600 hover:text-orange-500 hover:bg-orange-50 block px-3 py-2 rounded-lg text-base font-medium transition-all duration-300"
          >
            Home
          </a>
          <a 
            href="#about" 
            onClick={() => setIsOpen(false)} 
            className="text-slate-600 hover:text-orange-500 hover:bg-orange-50 block px-3 py-2 rounded-lg text-base font-medium transition-all duration-300"
          >
            About
          </a>
          <a 
            href="#skills" 
            onClick={() => setIsOpen(false)} 
            className="text-slate-600 hover:text-orange-500 hover:bg-orange-50 block px-3 py-2 rounded-lg text-base font-medium transition-all duration-300"
          >
            Skills
          </a>
          <a 
            href="#projects" 
            onClick={() => setIsOpen(false)} 
            className="text-slate-600 hover:text-orange-500 hover:bg-orange-50 block px-3 py-2 rounded-lg text-base font-medium transition-all duration-300"
          >
            Projects
          </a>
          <a 
            href="https://t.me/sokcheamoa" 
            onClick={() => setIsOpen(false)} 
            className="bg-gradient-to-r from-orange-500 to-orange-600 text-white block px-3 py-2 rounded-lg text-base font-medium text-center mt-4 transition-all duration-300"
          >
            Contact Me
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;