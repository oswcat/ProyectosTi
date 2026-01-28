
import React from 'react';
import { CpuChipIcon, BriefcaseIcon, UsersIcon, ShieldCheckIcon } from '../components/icons';
import { Logo } from '../assets/logo';
import { somosHistoria } from '../assets/images';

const values = [
  {
    icon: CpuChipIcon,
    title: 'Innovación Constante',
    description: 'Buscamos y aplicamos las tecnologías más avanzadas para ofrecer soluciones que no solo resuelven problemas, sino que anticipan el futuro.',
  },
  {
    icon: BriefcaseIcon,
    title: 'Compromiso con el Cliente',
    description: 'Nos convertimos en un socio estratégico. Tu éxito es nuestro objetivo, y trabajamos con total dedicación para alcanzarlo.',
  },
  {
    icon: UsersIcon,
    title: 'Sinergia y Colaboración',
    description: 'Fomentamos una comunicación abierta y un trabajo en equipo transparente, tanto internamente como con nuestros clientes, para lograr resultados extraordinarios.',
  },
   {
    icon: ShieldCheckIcon,
    title: 'Integridad y Confianza',
    description: 'Actuamos con honestidad y transparencia en cada proyecto. La seguridad y la confianza son la base de todo lo que construimos.',
  },
];


const SomosPage: React.FC = () => {
  return (
    <div className="animate-fade-in-up">
      <header className="bg-primary-darker text-text-primary py-20">
        <div className="container mx-auto px-4 text-center">
          <Logo className="h-20 w-auto mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold font-narrow">Quiénes Somos</h1>
          <p className="mt-4 text-lg text-text-secondary max-w-3xl mx-auto">
            Somos una empresa líder en la integración de soluciones tecnológicas, comprometida con la seguridad y la eficiencia de nuestros clientes.
          </p>
        </div>
      </header>
      
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <img src={somosHistoria} alt="Equipo colaborando" className="rounded-lg shadow-xl"/>
          </div>
          <div>
            <h2 className="text-3xl font-bold font-narrow text-text-primary">Nuestra Historia</h2>
            <p className="mt-4 text-text-secondary leading-relaxed">
              Fundada en 2005, Proyectos TI nació con la misión de proveer soluciones tecnológicas de vanguardia. A lo largo de los años, hemos crecido y evolucionado, adaptándonos a las nuevas tecnologías y a las cambiantes necesidades del mercado para convertirnos en un socio estratégico confiable para empresas de diversos sectores.
            </p>
            <p className="mt-4 text-text-secondary leading-relaxed">
              Nuestra experiencia abarca desde el diseño de infraestructura de red hasta la implementación de complejos sistemas de seguridad electrónica, siempre con un enfoque en la calidad, la innovación y la satisfacción del cliente.
            </p>
          </div>
        </div>
      </section>
      
      <section className="py-20 bg-primary-darker">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10">
            <div className="bg-primary p-8 rounded-lg shadow-md border border-border-color">
              <h3 className="text-2xl font-bold font-narrow text-secondary">Misión</h3>
              <p className="mt-2 text-text-secondary">
                Ofrecer soluciones tecnológicas integrales y personalizadas que impulsen el crecimiento y la seguridad de nuestros clientes, a través de la innovación, el conocimiento experto y un servicio de excelencia.
              </p>
            </div>
            <div className="bg-primary p-8 rounded-lg shadow-md border border-border-color">
              <h3 className="text-2xl font-bold font-narrow text-secondary">Visión</h3>
              <p className="mt-2 text-text-secondary">
                Ser la empresa de referencia en el sector de la tecnología y seguridad, reconocida por nuestra capacidad de adaptación, la calidad de nuestros proyectos y el compromiso con el éxito de nuestros socios comerciales.
              </p>
            </div>
          </div>
        </div>
      </section>

       <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold font-narrow text-text-primary">Nuestros Valores</h2>
          <p className="mt-2 text-text-secondary max-w-2xl mx-auto">
            Nuestra filosofía de trabajo se basa en cuatro pilares fundamentales que guían cada uno de nuestros proyectos.
          </p>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {values.map((value) => {
                const Icon = value.icon;
                return (
                  <div key={value.title} className="flex flex-col items-center text-center">
                    <div className="bg-secondary text-white rounded-full p-4 mb-4">
                        <Icon className="h-8 w-8" />
                    </div>
                    <h3 className="mt-2 text-xl font-bold text-text-primary">{value.title}</h3>
                    <p className="mt-2 text-sm text-text-secondary">{value.description}</p>
                  </div>
                )
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default SomosPage;