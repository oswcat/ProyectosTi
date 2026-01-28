
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

import { 
  BuildingStorefrontIcon, 
  TruckIcon, 
  BuildingOffice2Icon, 
  BanknotesIcon, 
  CheckCircleIcon,
  ChevronLeftIcon,
  ChevronRightIcon
} from '../components/icons';

interface IndustrySolution {
  title: string;
  icon: React.ElementType;
  description: string;
  solutions: string[];
}

const industrySolutions: IndustrySolution[] = [
  {
    title: 'Retail y Comercio',
    icon: BuildingStorefrontIcon,
    description: 'En un entorno competitivo, la eficiencia operativa y la seguridad son clave. Optimizamos la infraestructura para garantizar la continuidad del negocio y proteger sus activos.',
    solutions: [
      'Redes Wi-Fi de alta densidad para clientes y operaciones.',
      'Sistemas de Videovigilancia (CCTV) con analítica para prevención de pérdidas.',
      'Cableado estructurado para puntos de venta y sistemas de inventario.',
      'Control de acceso para áreas restringidas y almacenes.',
    ],
  },
  {
    title: 'Logística y Transporte',
    icon: TruckIcon,
    description: 'La visibilidad y seguridad en toda la cadena de suministro son vitales. Implementamos tecnología para monitorear, controlar y proteger sus operaciones logísticas.',
    solutions: [
      'Sistemas de CCTV para monitoreo de patios de maniobras y andenes.',
      'Control de acceso vehicular y de personal en centros de distribución.',
      'Enlaces inalámbricos para conectar almacenes y oficinas distantes.',
      'Análisis de riesgos para la protección de la cadena de suministro.',
    ],
  },
  {
    title: 'Corporativos y Oficinas',
    icon: BuildingOffice2Icon,
    description: 'Creamos entornos de trabajo seguros, eficientes y tecnológicamente avanzados que fomentan la productividad y el bienestar de los empleados.',
    solutions: [
      'Automatización de edificios (iluminación, climatización).',
      'Control de acceso biométrico y con tarjetas inteligentes.',
      'Infraestructura de red para soportar altas cargas de trabajo y videoconferencias.',
      'Sistemas de seguridad integrales para la protección de personas y activos.',
    ],
  },
  {
    title: 'Sector Financiero',
    icon: BanknotesIcon,
    description: 'La seguridad y el cumplimiento normativo son la máxima prioridad. Diseñamos sistemas robustos que protegen la información sensible y las instalaciones críticas.',
    solutions: [
      'Análisis de vulnerabilidades y riesgos de seguridad física.',
      'Sistemas de videovigilancia y control de acceso de alta seguridad.',
      'Infraestructura de red redundante y de alta disponibilidad.',
      'Planes de Continuidad de Negocio y Recuperación ante Desastres (BCP/DRP).',
    ],
  },
];

const linkedInPosts = [
  { url: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7304769235338059776?collapsed=1", title: "Publicación de Axis Communications" },
  { url: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7200579721453883392?collapsed=1", title: "Publicación de Honeywell" },
  { url: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7178385764836429824?collapsed=1", title: "Publicación de Dahua Technology" },
  { url: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7172979244369469440?collapsed=1", title: "Publicación de LenelS2" },
  { url: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7170438128958271488?collapsed=1", title: "Publicación de CommScope" },
];


const PortafolioPage: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? linkedInPosts.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const goToNext = () => {
    const isLastSlide = currentIndex === linkedInPosts.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  const goToSlide = (slideIndex: number) => {
    setCurrentIndex(slideIndex);
  };

  return (
    <div className="animate-fade-in-up">
      <header className="bg-primary-darker text-text-primary py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-narrow">Soluciones por Industria</h1>
          <p className="mt-4 text-lg text-text-secondary max-w-3xl mx-auto">
            Entendemos los desafíos únicos de cada sector. Descubre cómo nuestras soluciones personalizadas pueden impulsar tu negocio.
          </p>
        </div>
      </header>

      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 space-y-12">
          {industrySolutions.map((industry) => {
            const Icon = industry.icon;
            return (
              <div key={industry.title} className="bg-primary-darker p-8 rounded-lg shadow-lg border border-border-color transform hover:scale-[1.02] transition-transform duration-300">
                <div className="flex flex-col md:flex-row md:items-center gap-6 mb-6">
                  <Icon className="h-16 w-16 text-secondary flex-shrink-0" />
                  <div>
                    <h2 className="text-3xl font-bold font-narrow text-text-primary">{industry.title}</h2>
                    <p className="mt-1 text-text-secondary">{industry.description}</p>
                  </div>
                </div>
                
                <div>
                    <h3 className="text-xl font-bold text-text-primary mb-4">Soluciones Clave:</h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
                        {industry.solutions.map((solution, index) => (
                            <li key={index} className="flex items-start">
                                <CheckCircleIcon className="h-6 w-6 text-secondary mr-3 mt-0.5 flex-shrink-0" />
                                <span className="text-text-secondary">{solution}</span>
                            </li>
                        ))}
                    </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* News Section */}
      <section className="py-20 bg-primary-darker">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-narrow text-text-primary">Novedades de Nuestros Partners</h2>
            <p className="mt-2 text-lg text-text-secondary max-w-3xl mx-auto">
              Mantente al día con las últimas innovaciones de los líderes tecnológicos con los que trabajamos.
            </p>
          </div>
          <div className="max-w-xl mx-auto relative group">
              <div className="w-full h-[650px] bg-primary rounded-lg shadow-lg border border-border-color overflow-hidden flex items-center justify-center">
                   <iframe
                      key={currentIndex}
                      src={linkedInPosts[currentIndex].url}
                      height="650"
                      width="504"
                      frameBorder="0"
                      allowFullScreen={true}
                      title={linkedInPosts[currentIndex].title}
                      className="animate-fade-in-up">
                   </iframe>
              </div>
              {/* Left Arrow */}
              <button onClick={goToPrevious} className="absolute top-1/2 -translate-y-1/2 -left-4 md:-left-12 p-2 bg-white/50 hover:bg-white rounded-full shadow-md transition-all opacity-0 group-hover:opacity-100 focus:outline-none">
                  <ChevronLeftIcon className="h-6 w-6 text-text-primary" />
              </button>
              {/* Right Arrow */}
              <button onClick={goToNext} className="absolute top-1/2 -translate-y-1/2 -right-4 md:-right-12 p-2 bg-white/50 hover:bg-white rounded-full shadow-md transition-all opacity-0 group-hover:opacity-100 focus:outline-none">
                  <ChevronRightIcon className="h-6 w-6 text-text-primary" />
              </button>
          </div>
          <div className="flex justify-center mt-6 space-x-3">
              {linkedInPosts.map((_, slideIndex) => (
                  <button 
                    key={slideIndex} 
                    onClick={() => goToSlide(slideIndex)}
                    className={`h-3 w-3 rounded-full transition-colors ${currentIndex === slideIndex ? 'bg-secondary' : 'bg-text-tertiary hover:bg-text-secondary'}`}
                    aria-label={`Ir a la noticia ${slideIndex + 1}`}
                    ></button>
              ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary">
        <div className="container mx-auto px-4 py-16 text-center">
          <h2 className="text-3xl font-bold font-narrow text-white">¿Tu industria no está en la lista?</h2>
          <p className="mt-2 text-white/90 max-w-2xl mx-auto">
            No te preocupes. Nuestras soluciones son flexibles y adaptables. Contáctanos para discutir tus necesidades específicas.
          </p>
          <Link to="/contacto" className="mt-8 inline-block px-8 py-3 bg-white text-secondary font-bold rounded-full transition-transform duration-300 transform hover:scale-105">
            Solicitar una Consultoría
          </Link>
        </div>
      </section>
    </div>
  );
};

export default PortafolioPage;
