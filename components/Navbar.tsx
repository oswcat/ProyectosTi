import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { MenuIcon, XIcon } from './icons';
// FIX: Corrected import path for the Logo component to resolve to the .tsx file.
import { Logo } from '../assets/logo.tsx';

const navLinks = [
  { name: 'INICIO', path: '/' },
  { name: 'SOMOS', path: '/somos' },
  { name: 'PORTAFOLIO', path: '/portafolio' },
  { name: 'SERVICIOS', path: '/servicios' },
  { name: 'CONTACTO', path: '/contacto' },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  useEffect(() => {
    if (isOpen) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
    return () => {
        document.body.style.overflow = '';
    }
  }, [isOpen]);

  const linkClass = "relative font-narrow tracking-wider uppercase text-sm font-bold transition-colors duration-300 after:content-[''] after:absolute after:bottom-[-4px] after:left-1/2 after:h-[2px] after:w-0 after:bg-secondary after:transition-all after:duration-300 after:-translate-x-1/2 group-hover:after:w-full";
  const activeLinkClass = "text-secondary";
  const inactiveLinkClass = "text-text-secondary hover:text-secondary";

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-primary/80 shadow-md backdrop-blur-sm' : 'bg-primary'}`}>
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <NavLink to="/">
              <Logo className="h-14 w-auto text-text-primary" />
            </NavLink>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) => `group ${isActive ? activeLinkClass : inactiveLinkClass}`}
                >
                  <span className={linkClass}>
                    {link.name}
                  </span>
                </NavLink>
              ))}
            </div>
          </div>
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-text-secondary hover:text-secondary focus:outline-none z-50"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <XIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 bg-primary transform transition-transform duration-300 ease-in-out md:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        id="mobile-menu"
      >
        <div className="pt-24 pb-3 space-y-1 px-5">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-4 rounded-md text-center text-xl font-medium font-narrow tracking-wider uppercase ${
                  isActive ? 'bg-secondary text-white' : 'text-text-secondary'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Navbar;