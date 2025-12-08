import { useState } from "react";
import { motion } from "motion/react";

function Navigation({ onLinkClick }) {
  const handleClick = (e, href) => {
    e.preventDefault();
    
    // Close mobile menu if callback provided
    if (onLinkClick) onLinkClick();
    
    // Handle external links
    if (href.startsWith('http') || href.endsWith('.pdf')) {
      window.open(href, '_blank');
      return;
    }
    
    // Handle hash links
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        const headerOffset = 80; // Height of fixed navbar
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
  };
  
  return (
    <ul className="nav-ul">
      <li className="nav-li">
        <a 
          className="nav-link" 
          href="#home"
          onClick={(e) => handleClick(e, '#home')}
        >
          Home
        </a>
      </li>
      <li className="nav-li">
        <a 
          className="nav-link" 
          href="#about"
          onClick={(e) => handleClick(e, '#about')}
        >
          About
        </a>
      </li>
      <li className="nav-li">
        <a 
          className="nav-link" 
          href="#work"
          onClick={(e) => handleClick(e, '#work')}
        >
          Work
        </a>
      </li>
      <li className="nav-li">
        <a 
          className="nav-link" 
          href="#contact"
          onClick={(e) => handleClick(e, '#contact')}
        >
          Contact
        </a>
      </li>
      <li className="nav-li">
        <a 
          className="nav-link text-aqua hover:text-mint" 
          href="/resume.pdf"
          onClick={(e) => handleClick(e, '/resume.pdf')}
        >
          Resume
        </a>
      </li>
    </ul>
  );
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  const handleLinkClick = () => {
    setIsOpen(false);
  };
  
  return (
    <header className="fixed top-0 inset-x-0 z-50 w-full backdrop-blur-lg bg-primary/40">
      <div className="mx-auto c-space max-w-7xl">
        <div className="flex items-center justify-between py-2 sm:py-0">
          <div className="flex items-center gap-4">
            <a
              href="/"
              className="text-xl font-bold transition-colors text-neutral-400 hover:text-white"
            >
               Nimish Agarwal
            </a>
            <div className="hidden sm:flex gap-2">
              <a 
                href="https://github.com/NimishAgarwal108" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm transition-colors text-neutral-400 hover:text-white"
              >
                GitHub
              </a>
              <span className="text-neutral-400">|</span>
              <a 
                href="https://www.linkedin.com/in/nimish-agarwal-a12108252/" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm transition-colors text-neutral-400 hover:text-white"
              >
                LinkedIn
              </a>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex cursor-pointer text-neutral-400 hover:text-white focus:outline-none sm:hidden"
            aria-label="Toggle menu"
          >
            <img
              src={isOpen ? "assets/close.svg" : "assets/menu.svg"}
              className="w-6 h-6"
              alt="toggle"
            />
          </button>
          <nav className="hidden sm:flex">
            <Navigation onLinkClick={null} />
          </nav>
        </div>
      </div>
      {isOpen && (
        <motion.div
          className="block overflow-hidden text-center sm:hidden bg-primary/95 backdrop-blur-lg"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <nav className="pb-5">
            <Navigation onLinkClick={handleLinkClick} />
          </nav>
        </motion.div>
      )}
    </header>
  );
};

export default Navbar;