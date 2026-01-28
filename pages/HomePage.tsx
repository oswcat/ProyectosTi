
import React from 'react';
import { Link } from 'react-router-dom';
import { QuoteIcon } from '../components/icons';
import AnimatedStatistic from '../components/AnimatedStatistic';
import { heroVideo } from '../assets/videos';
import { Logo } from '../assets/logo';
import {
  serviceInfraestructura,
  serviceSeguridad,
  serviceAnalisis,
  aboutUsSnippet,
  clientLogo1,
  clientLogo2,
  clientLogo3,
  clientLogo4,
  clientLogo5,
  clientLogo6,
  clientLogo7
} from '../assets/images';

const services = [
  {
    title: "Infraestructura Tecnológica",
    description: "Soluciones de conectividad y cableado estructurado para optimizar la comunicación de su empresa.",
    imageUrl: serviceInfraestructura,
  },
  {
    title: "Seguridad Electrónica",
    description: "Sistemas de videovigilancia y control de acceso para proteger sus activos y personal.",
    imageUrl: serviceSeguridad,
  },
  {
    title: "Análisis de Riesgos",
    description: "Identificación y mitigación de vulnerabilidades para garantizar la continuidad de su negocio.",
    imageUrl: serviceAnalisis,
  },
];

const clientLogos = [
    { name: 'LogoIpsum 1', src: clientLogo1 },
    { name: 'LogoIpsum 2', src: clientLogo2 },
    { name: 'LogoIpsum 3', src: clientLogo3 },
    { name: 'LogoIpsum 4', src: clientLogo4 },
    { name: 'LogoIpsum 5', src: clientLogo5 },
    { name: 'LogoIpsum 6', src: clientLogo6 },
    { name: 'LogoIpsum 7', src: clientLogo7 },
];

const testimonials = [
    {
        quote: "La implementación de la nueva red corporativa fue impecable. El equipo de Proyectos TI demostró un profesionalismo y una eficiencia extraordinarios.",
        author: "Carlos Mendoza",
        role: "Gerente de TI, Retail Corp"
    },
    {
        quote: "El sistema de seguridad que instalaron no solo es de última generación, sino que nos ha dado una tranquilidad que no tiene precio. Su soporte post-implementación es excelente.",
        author: "Sofía Hernández",
        role: "Directora de Operaciones, Logística Total"
    },
     {
        quote: "El análisis de riesgos que realizaron fue increíblemente detallado y nos abrió los ojos a vulnerabilidades que no habíamos considerado. Son verdaderos expertos.",
        author: "Andrés Villanueva",
        role: "CFO, Financiera Confianza"
    }
]

const HomePage: React.FC = () => {
  return (
    <div className="animate-fade-in-up">
      {/* Hero Section */}
      <section className="relative h-[70vh] md:h-[90vh] flex items-center justify-center text-center text-white overflow-hidden">
        <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute z-0 w-auto min-w-full min-h-full max-w-none"
            style={{ objectFit: 'cover', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
        >
            <source src={heroVideo} type="video/mp4" />
            Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-black bg-opacity-60" />
        <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center items-center">
          <Logo className="h-24 w-auto mb-4 animate-fade-in-up" style={{ animationDelay: '0.1s', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.7))' }} />
          <h1 className="text-4xl md:text-6xl font-bold font-narrow tracking-tight leading-tight animate-fade-in-up" style={{ animationDelay: '0.2s' }}>Soluciones Integrales en Tecnología y Seguridad</h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl animate-fade-in-up text-gray-200" style={{ animationDelay: '0.4s' }}>Desde infraestructura tecnológica hasta análisis de riesgos, construimos la base para su éxito.</p>
          <Link to="/contacto" className="mt-8 px-8 py-3 bg-secondary hover:bg-secondary-hover text-white font-bold rounded-full transition-transform duration-300 transform hover:scale-105 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            Contáctanos
          </Link>
        </div>
      </section>

       {/* Clients Section */}
       <section className="py-16 bg-primary-darker">
           <div className="container mx-auto px-4">
               <h3 className="text-center text-xl font-semibold text-text-secondary tracking-wider uppercase">Empresas que confían en nosotros</h3>
               <div className="mt-8 relative w-full overflow-hidden group">
                   <div className="flex animate-scroll group-hover:[animation-play-state:paused]">
                       {[...clientLogos, ...clientLogos].map((logo, index) => (
                           <div key={index} className="flex-shrink-0" style={{ width: '250px' }}>
                               <img className="h-9 mx-auto" src={logo.src} alt={logo.name} />
                           </div>
                       ))}
                   </div>
               </div>
           </div>
       </section>

      {/* Services Overview */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-narrow text-text-primary">Nuestros Pilares</h2>
            <p className="mt-2 text-lg text-text-secondary">Soluciones robustas para los desafíos de hoy.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="group bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 border border-border-color hover:border-secondary/50">
                <img src={service.imageUrl} alt={service.title} className="w-full h-56 object-cover group-hover:opacity-90 transition-opacity" />
                <div className="p-6">
                  <h3 className="text-xl font-bold font-narrow text-text-primary">{service.title}</h3>
                  <p className="mt-2 text-text-secondary">{service.description}</p>
                   <Link to="/servicios" className="inline-block mt-4 text-secondary font-bold group-hover:underline">
                    Ver más &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

       {/* Animated Statistics Section */}
      <section className="py-20 bg-primary-darker text-text-primary">
        <div className="container mx-auto px-4">
           <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-narrow">Nuestra Experiencia en Cifras</h2>
            <p className="mt-2 text-lg text-text-secondary">Resultados que hablan por sí mismos.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <AnimatedStatistic target={15} label="Años de Experiencia" suffix="+" />
              <AnimatedStatistic target={250} label="Proyectos Completados" suffix="+" />
              <AnimatedStatistic target={98} label="Satisfacción del Cliente" suffix="%" />
              <AnimatedStatistic target={50} label="Certificaciones" suffix="+" />
          </div>
        </div>
      </section>

      {/* About Us Snippet */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <Logo className="h-14 w-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold font-narrow text-text-primary">Diseño y Consultoría de Sistemas de Protección Física</h2>
            <p className="mt-4 text-text-secondary leading-relaxed">
              Basados en requerimientos corporativos, las facilidades arquitectónicas del sitio y un análisis exhaustivo de riesgos y vulnerabilidades, desarrollamos la proyección, administración y supervisión de proyectos de sistemas de seguridad electrónica que representarán su primera línea de defensa.
            </p>
            <Link to="/somos" className="mt-6 inline-block px-6 py-3 border border-secondary text-secondary font-bold rounded-full hover:bg-secondary hover:text-white transition-colors duration-300">
              Conoce más sobre nosotros
            </Link>
          </div>
          <div>
            <img src={aboutUsSnippet} alt="Consultoría" className="rounded-lg shadow-2xl" />
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
       <section className="py-20 bg-primary-darker">
           <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold font-narrow text-text-primary">Lo Que Dicen Nuestros Clientes</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="bg-primary p-8 rounded-lg shadow-lg flex flex-col border border-border-color">
                            <QuoteIcon className="h-10 w-10 text-secondary mb-4" />
                            <p className="text-text-secondary italic flex-grow">"{testimonial.quote}"</p>
                            <div className="mt-6">
                                <p className="font-bold text-text-primary">{testimonial.author}</p>
                                <p className="text-sm text-text-tertiary">{testimonial.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
           </div>
       </section>

      {/* CTA Section */}
      <section className="bg-secondary">
        <div className="container mx-auto px-4 py-16 text-center">
          <h2 className="text-3xl font-bold font-narrow text-white">¿Cómo podemos ayudarte?</h2>
          <p className="mt-2 text-white/90 max-w-2xl mx-auto">
            Estamos listos para escuchar tus necesidades y ofrecerte una solución a la medida.
          </p>
          <a href="mailto:contacto@proyectosti.mx" className="mt-8 inline-block px-8 py-3 bg-white text-secondary font-bold rounded-full transition-transform duration-300 transform hover:scale-105">
            Enviar Solicitud
          </a>
        </div>
      </section>
    </div>
  );
};

export default HomePage;