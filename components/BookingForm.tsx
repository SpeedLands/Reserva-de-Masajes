
import React, { useState } from 'react';
import { Service } from '../types';
import ServiceSelector from './ServiceSelector';

interface BookingFormProps {
  services: Service[];
  onSubmit: (details: { name: string; email: string; phone: string; service: Service; }) => void;
  onBack: () => void;
}

const BookingForm: React.FC<BookingFormProps> = ({ services, onSubmit, onBack }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedService, setSelectedService] = useState<Service>(services[0]);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !selectedService) {
        setError('Por favor, complete todos los campos.');
        return;
    }
    // Basic email validation
    if (!/\S+@\S+\.\S+/.test(email)) {
        setError('Por favor, ingrese un correo electrónico válido.');
        return;
    }
    setError('');
    onSubmit({ name, email, phone, service: selectedService });
  };

  return (
    <div className="animate-fade-in">
        <h2 className="text-2xl font-serif text-stone-700 mb-2">3. Complete sus Datos</h2>
        <p className="text-stone-500 mb-6">Casi hemos terminado. Solo necesitamos algunos detalles.</p>

        <form onSubmit={handleSubmit} className="space-y-6">
            <div>
                <label htmlFor="service" className="block text-sm font-medium text-stone-600 mb-2">Servicio</label>
                <ServiceSelector services={services} selectedService={selectedService} onSelectService={setSelectedService} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-stone-600 mb-1">Nombre Completo</label>
                    <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-2 border border-beige-300 rounded-lg focus:ring-mint-500 focus:border-mint-500 transition"
                        placeholder="Su nombre"
                    />
                </div>
                <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-stone-600 mb-1">Número de Teléfono</label>
                    <input
                        type="tel"
                        id="phone"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-2 border border-beige-300 rounded-lg focus:ring-mint-500 focus:border-mint-500 transition"
                        placeholder="Para notificaciones (ej. +34...)"
                    />
                </div>
            </div>
             <div>
                <label htmlFor="email" className="block text-sm font-medium text-stone-600 mb-1">Correo Electrónico</label>
                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2 border border-beige-300 rounded-lg focus:ring-mint-500 focus:border-mint-500 transition"
                    placeholder="sunombre@ejemplo.com"
                />
            </div>
            
            {error && <p className="text-red-500 text-sm">{error}</p>}

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
                 <button type="submit" className="w-full sm:w-auto flex-grow bg-mint-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-mint-600 transition-transform hover:scale-105 shadow-md">
                    Confirmar Reserva
                </button>
                <button type="button" onClick={onBack} className="w-full sm:w-auto bg-gray-200 text-stone-700 font-medium py-3 px-6 rounded-lg hover:bg-gray-300 transition">
                    Volver
                </button>
            </div>
        </form>
    </div>
  );
};

export default BookingForm;
