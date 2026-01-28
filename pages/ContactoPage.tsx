
import React, { useState } from 'react';
import CoverageMap from '../components/CoverageMap';
import { Logo } from '../assets/logo.tsx';

const ContactoPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically handle form submission, e.g., send to an API
    alert('Gracias por tu mensaje. Nos pondremos en contacto contigo pronto.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="animate-fade-in-up">
       <header className="bg-primary-darker text-text-primary py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-narrow">Contáctanos</h1>
          <p className="mt-4 text-lg text-text-secondary max-w-3xl mx-auto">
            Estamos listos para ayudarte. Envíanos un mensaje y nuestro equipo se pondrá en contacto contigo.
          </p>
        </div>
      </header>
      
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            
            {/* Contact Form */}
            <div className="bg-primary-darker p-8 rounded-lg shadow-lg border border-border-color">
              <Logo className="h-14 w-auto mx-auto mb-6" />
              <h2 className="text-2xl font-bold font-narrow text-text-primary mb-6 text-center">Envíanos un Mensaje</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-text-secondary">Nombre Completo</label>
                  <input type="text" name="name" id="name" required value={formData.name} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-primary border border-border-color rounded-md shadow-sm focus:outline-none focus:ring-secondary focus:border-secondary sm:text-sm text-text-primary" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-text-secondary">Correo Electrónico</label>
                  <input type="email" name="email" id="email" required value={formData.email} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-primary border border-border-color rounded-md shadow-sm focus:outline-none focus:ring-secondary focus:border-secondary sm:text-sm text-text-primary" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-text-secondary">Teléfono</label>
                  <input type="tel" name="phone" id="phone" value={formData.phone} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-primary border border-border-color rounded-md shadow-sm focus:outline-none focus:ring-secondary focus:border-secondary sm:text-sm text-text-primary" />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-text-secondary">Mensaje</label>
                  <textarea name="message" id="message" rows={4} required value={formData.message} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-primary border border-border-color rounded-md shadow-sm focus:outline-none focus:ring-secondary focus:border-secondary sm:text-sm text-text-primary"></textarea>
                </div>
                <div>
                  <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-sm text-sm font-bold text-white bg-secondary hover:bg-secondary-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary transition-colors">
                    Enviar Mensaje
                  </button>
                </div>
              </form>
            </div>
            
            {/* Contact Info & Map */}
            <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-bold font-narrow text-text-primary">Información de Contacto</h3>
                  <div className="mt-4 space-y-2 text-text-secondary">
                      <p><strong>Teléfono:</strong> +52 55 1234 5678</p>
                      <p><strong>Email:</strong> <a href="mailto:contacto@proyectosti.mx" className="text-secondary hover:underline">contacto@proyectosti.mx</a></p>
                  </div>
                </div>
                <div>
                    <h3 className="text-xl font-bold font-narrow text-text-primary">Zonas de Cobertura</h3>
                    <p className="mt-2 text-sm text-text-secondary">
                      Haz clic en un estado para registrar tu interés, incluso en nuestras posibles zonas de trabajo.
                    </p>
                    <div className="mt-4 h-96 bg-primary-darker rounded-lg shadow-md overflow-hidden border border-border-color p-4">
                       <CoverageMap />
                    </div>
                </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactoPage;