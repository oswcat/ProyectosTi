
import React, { useState } from 'react';
import type { Service } from '../types';
import {
    ServerStackIcon,
    ShieldCheckIcon,
    CpuChipIcon,
    ChartBarIcon,
    ClipboardDocumentCheckIcon
} from '../components/icons';
import { brandLogos } from '../assets/brandLogos';

interface ServiceWithIcon extends Service {
    icon: React.ElementType;
}

const services: ServiceWithIcon[] = [
    {
        title: "Infraestructura Tecnológica",
        description: "Diseñamos y construimos la columna vertebral de su red de comunicaciones, garantizando alta disponibilidad y rendimiento.",
        details: [
            "Cableado Estructurado: Implementación de sistemas de cableado de cobre y fibra óptica, certificados bajo estándares internacionales.",
            "Enlaces Inalámbricos: Conexiones punto a punto y punto a multipunto para interconectar sedes o proveer acceso en zonas de difícil cobertura.",
            "Redes LAN/WAN y Wi-Fi: Diseño, configuración y optimización de redes alámbricas e inalámbricas para un rendimiento superior."
        ],
        icon: ServerStackIcon
    },
    {
        title: "Seguridad Electrónica y de la Información",
        description: "Protegemos sus activos, personal e información con sistemas de seguridad integrales y de última generación.",
        details: [
            "Videovigilancia (CCTV): Sistemas de cámaras IP con analítica de video, grabación centralizada y acceso remoto.",
            "Control de Acceso: Soluciones biométricas, de tarjetas de proximidad y vehiculares para gestionar el ingreso a sus instalaciones.",
            "Sistemas de Detección de Intrusión: Alarmas perimetrales e internas para una respuesta rápida ante cualquier amenaza."
        ],
        icon: ShieldCheckIcon
    },
    {
        title: "Automatización",
        description: "Integramos tecnologías para crear espacios inteligentes, eficientes y confortables.",
        details: [
            "Edificios Inteligentes: Control centralizado de iluminación, climatización, persianas y sistemas audiovisuales.",
            "Automatización de Procesos: Soluciones para optimizar tareas operativas y mejorar la eficiencia.",
        ],
        icon: CpuChipIcon
    },
    {
        title: "Estudios de Vulnerabilidad y Análisis de Riesgos",
        description: "Identificamos las debilidades en su seguridad física y lógica para desarrollar planes de mitigación efectivos.",
        details: [
            "Evaluación de Seguridad Física: Análisis de perímetros, accesos, barreras y procedimientos de seguridad.",
            "Análisis de Riesgos Operacionales: Identificación de amenazas que puedan afectar la continuidad de su negocio.",
            "Planes de Continuidad de Negocio (BCP) y Recuperación de Desastres (DRP)."
        ],
        icon: ChartBarIcon
    },
    {
        title: "Administración de Proyectos Tecnológicos (Commissioning)",
        description: "Gestionamos sus proyectos de tecnología de principio a fin, asegurando que se cumplan los objetivos en tiempo, costo y calidad.",
        details: [
            "Planificación y Diseño: Definición de alcances, cronogramas y presupuestos.",
            "Supervisión y Ejecución: Coordinación de proveedores y seguimiento de avances.",
            "Puesta en Marcha y Entrega: Verificación final de sistemas y entrega de documentación completa."
        ],
        icon: ClipboardDocumentCheckIcon
    }
];

const ServiciosPage: React.FC = () => {
    const [selectedService, setSelectedService] = useState(services[0]);

    return (
        <div className="animate-fade-in-up">
            <header className="bg-primary-darker text-text-primary py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold font-narrow">Nuestros Servicios</h1>
                    <p className="mt-4 text-lg text-text-secondary max-w-3xl mx-auto">
                        Ofrecemos un portafolio completo de soluciones tecnológicas para cubrir todas las necesidades de su organización.
                    </p>
                </div>
            </header>

            <section className="py-20 bg-primary">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row gap-12">
                        {/* Service List / Tabs */}
                        <div className="md:w-1/3 space-y-2">
                            {services.map((service) => (
                                <button
                                    key={service.title}
                                    onClick={() => setSelectedService(service)}
                                    className={`w-full text-left p-4 rounded-lg transition-all duration-300 flex items-center gap-4 border ${
                                        selectedService.title === service.title
                                            ? 'bg-secondary text-white shadow-lg border-secondary'
                                            : 'bg-white hover:bg-gray-50 border-border-color'
                                    }`}
                                >
                                    <service.icon className={`h-8 w-8 flex-shrink-0 ${selectedService.title === service.title ? 'text-white' : 'text-text-primary'}`} />
                                    <span className={`font-bold font-narrow ${selectedService.title === service.title ? 'text-white' : 'text-text-primary'}`}>{service.title}</span>
                                </button>
                            ))}
                        </div>

                        {/* Service Content */}
                        <div className="md:w-2/3">
                            <div className="p-8 bg-primary-darker rounded-lg shadow-inner animate-fade-in-up border border-border-color" key={selectedService.title}>
                                <div className="flex items-center gap-4 mb-4">
                                     <selectedService.icon className="h-10 w-10 text-secondary"/>
                                     <h2 className="text-3xl font-bold font-narrow text-text-primary">{selectedService.title}</h2>
                                </div>
                               
                                <p className="mb-6 text-text-secondary leading-relaxed">{selectedService.description}</p>
                                <ul className="list-none space-y-3">
                                    {selectedService.details.map((detail, i) => (
                                        <li key={i} className="flex items-start">
                                            <svg className="w-5 h-5 text-secondary mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                            <span className="text-text-secondary">{detail}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            
            <section className="py-20 bg-primary-darker">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold font-narrow text-text-primary">Nuestros Partners Tecnológicos</h2>
                    <p className="mt-2 text-text-secondary max-w-2xl mx-auto">
                        Trabajamos con las marcas líderes en la industria para garantizar soluciones de la más alta calidad y fiabilidad.
                    </p>
                    <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 items-center">
                        {brandLogos.map((brand) => (
                            <div key={brand.name} className="p-4 flex justify-center items-center h-24 bg-primary rounded-lg shadow-sm grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300 hover:scale-105 hover:shadow-lg border border-border-color">
                                <img src={brand.src} alt={`${brand.name} logo`} className="max-h-12 w-auto object-contain" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ServiciosPage;
