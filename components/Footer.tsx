import React from 'react';
import { NavLink } from 'react-router-dom';
import { FacebookIcon, PhoneIcon, EnvelopeIcon } from './icons';
// FIX: Corrected import path for the Logo component to resolve to the .tsx file.
import { Logo } from '../assets/logo.tsx';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary-darker text-text-secondary border-t border-border-color">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* About */}
          <div className="space-y-4">
            <NavLink to="/">
                <Logo className="h-14 w-auto text-text-primary" />
            </NavLink>
            <p className="text-sm text-text-secondary">
              Integrando soluciones tecnológicas para un futuro seguro y conectado.
            </p>
            <div className="flex space-x-4 pt-2">
               <a href="https://www.facebook.com/proyectos.ti/" target="_blank" rel="noopener noreferrer" className="text-text-tertiary hover:text-secondary transition-colors">
                 <span className="sr-only">Facebook</span>
                 <FacebookIcon className="h-7 w-7"/>
               </a>
             </div>
          </div>
          
          {/* Navigation */}
          <div>
            <h3 className="text-lg font-narrow font-bold text-text-primary uppercase tracking-wider">Navegación</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li><NavLink to="/somos" className="hover:text-secondary transition-colors">Somos</NavLink></li>
              <li><NavLink to="/portafolio" className="hover:text-secondary transition-colors">Portafolio</NavLink></li>
              <li><NavLink to="/servicios" className="hover:text-secondary transition-colors">Servicios</NavLink></li>
              <li><NavLink to="/contacto" className="hover:text-secondary transition-colors">Contacto</NavLink></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Aviso de Privacidad</a></li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h3 className="text-lg font-narrow font-bold text-text-primary uppercase tracking-wider">Contacto</h3>
            <ul className="mt-4 space-y-4 text-sm text-text-secondary">
              <li className="flex items-center">
                <PhoneIcon className="h-5 w-5 mr-3 text-secondary flex-shrink-0"/>
                <a href="tel:+525512345678" className="hover:text-secondary transition-colors">+52 55 1234 5678</a>
              </li>
               <li className="flex items-center">
                <EnvelopeIcon className="h-5 w-5 mr-3 text-secondary flex-shrink-0"/>
                <a href="mailto:contacto@proyectosti.mx" className="hover:text-secondary transition-colors">contacto@proyectosti.mx</a>
              </li>
            </ul>
          </div>
          
          {/* Newsletter/CTA */}
          <div>
             <h3 className="text-lg font-narrow font-bold text-text-primary uppercase tracking-wider">Mantente Conectado</h3>
             <p className="mt-4 text-sm text-text-secondary">
                Suscríbete para recibir noticias sobre tecnología y seguridad.
             </p>
             <form className="mt-4 flex">
                <input type="email" placeholder="Tu correo electrónico" className="w-full bg-primary border border-border-color rounded-l-md px-3 py-2 text-sm text-text-primary focus:ring-secondary focus:border-secondary focus:outline-none"/>
                <button type="submit" className="bg-secondary hover:bg-secondary-hover text-white font-bold px-4 py-2 rounded-r-md transition-colors">
                    &rarr;
                </button>
             </form>
          </div>

        </div>
      </div>
      <div className="bg-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 text-center text-xs text-text-secondary">
            <p>Derechos Reservados © {new Date().getFullYear()} Proyectos en Tecnología de Información, S.A. de C.V.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;