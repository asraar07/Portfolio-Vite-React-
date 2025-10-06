import React, { useState } from 'react';

const Header = () => {
  const [open, setOpen] = useState(false);

  const handleToggle = () => setOpen(prev => !prev);
  const handleClose = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-dark-base bg-opacity-95 shadow-xl shadow-dark-base/50 backdrop-blur-sm border-b border-dark-card">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center py-4">
        <div className="text-xl font-bold text-accent">
          Asraar Javeed
        </div>
        <div className="hidden md:flex space-x-8 items-center">
          {/* High contrast text against dark background */}
          <a href="#hero" className="text-text-primary hover:text-accent transition duration-300">About</a>
          <a href="#experience" className="text-text-primary hover:text-accent transition duration-300">Experience</a>
          <a href="#projects" className="text-text-primary hover:text-accent transition duration-300">Projects</a>
          <a href="#contact" className="text-text-primary hover:text-accent transition duration-300">Contact</a>
          
          <a 
            href="Asraar Javeed_resume.pdf" 
            className="py-2 px-4 rounded-full border-2 border-accent text-accent font-semibold hover:bg-accent hover:text-dark-base transition duration-300 shadow-md shadow-accent/40"
            download
          >
            Download Resume
          </a>
        </div>
            {/* Mobile toggle button */}
            <div className="md:hidden">
              <button
                onClick={handleToggle}
                aria-controls="mobile-menu"
                aria-expanded={open}
                aria-label={open ? 'Close menu' : 'Open menu'}
                className="inline-flex items-center justify-center p-2 rounded-md text-text-primary hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent"
              >
                {/* Icon: hamburger / close */}
                <svg className={`h-6 w-6 transition-transform duration-200 ${open ? 'transform rotate-90' : ''}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  {open ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
      </nav>
          {/* Mobile menu panel */}
          <div id="mobile-menu" className={`md:hidden ${open ? 'block' : 'hidden'} px-4 pb-4`}>
            <div className="flex flex-col space-y-3">
              <a href="#hero" onClick={handleClose} className="text-text-primary hover:text-accent transition duration-200">About</a>
              <a href="#experience" onClick={handleClose} className="text-text-primary hover:text-accent transition duration-200">Experience</a>
              <a href="#projects" onClick={handleClose} className="text-text-primary hover:text-accent transition duration-200">Projects</a>
              <a href="#contact" onClick={handleClose} className="text-text-primary hover:text-accent transition duration-200">Contact</a>
              <a
                href="Asraar Javeed_resume.pdf"
                className="py-2 px-4 rounded-full border-2 border-accent text-accent font-semibold hover:bg-accent hover:text-dark-base transition duration-300 shadow-md shadow-accent/40 w-max"
                download
                onClick={handleClose}
              >
                Download Resume
              </a>
            </div>
          </div>
    </header>
  );
};

export default Header;