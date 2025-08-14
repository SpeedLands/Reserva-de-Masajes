
import React from 'react';
import { Service } from '../types';

interface ServiceSelectorProps {
  services: Service[];
  selectedService: Service;
  onSelectService: (service: Service) => void;
}

const ServiceSelector: React.FC<ServiceSelectorProps> = ({ services, selectedService, onSelectService }) => {
  return (
    <div className="space-y-3">
      {services.map((service) => {
        const isSelected = service.id === selectedService.id;
        return (
          <div
            key={service.id}
            onClick={() => onSelectService(service)}
            className={`p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
              isSelected
                ? 'bg-mint-100 border-mint-500 ring-2 ring-mint-500'
                : 'bg-white border-beige-300 hover:border-mint-400'
            }`}
          >
            <div className="flex justify-between items-center">
              <div>
                <h4 className="font-bold text-stone-800">{service.name}</h4>
                <p className="text-sm text-stone-500 mt-1">{service.description}</p>
              </div>
              <div className="text-right ml-4 flex-shrink-0">
                <p className="font-bold text-lg text-mint-600">${service.price}</p>
                <p className="text-xs text-stone-500">{service.duration} min</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ServiceSelector;
