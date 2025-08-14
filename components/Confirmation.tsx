import React from 'react';
import { BookingDetails } from '../types';
import { CheckCircleIcon, WhatsAppIcon, MailIcon } from './icons';

interface ConfirmationProps {
  details: BookingDetails;
  message: string;
  onNewBooking: () => void;
}

const Confirmation: React.FC<ConfirmationProps> = ({ details, message, onNewBooking }) => {
    
  const whatsappMessage = `¡Hola! Acabo de confirmar mi cita en Serenity Flow para un ${details.service.name} el ${details.date} a las ${details.time}. ¡Nos vemos pronto!`;
  const whatsappUrl = `https://api.whatsapp.com/send?phone=${details.phone}&text=${encodeURIComponent(whatsappMessage)}`;
  
  const emailSubject = `Confirmación de Cita: ${details.service.name} en Serenity Flow`;
  const emailBody = `Hola ${details.name},\n\n¡Tu cita ha sido confirmada!\n\nAquí tienes los detalles:\n- Servicio: ${details.service.name}\n- Fecha: ${details.date}\n- Hora: ${details.time}\n\n"${message}"\n\nSi necesitas cambiar o cancelar tu cita, por favor contáctanos.\n\nTe esperamos,\nEl equipo de Serenity Flow`;
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(details.email)}&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

  return (
    <>
      <div className="text-center py-8 px-4 animate-fade-in">
        <CheckCircleIcon className="w-20 h-20 text-mint-500 mx-auto" />
        <h2 className="text-3xl font-serif text-stone-800 mt-4">¡Cita Confirmada!</h2>
        <p className="text-stone-600 mt-2 max-w-xl mx-auto">
          Gracias por reservar con nosotros, {details.name}. Su momento de relajación está a solo un paso.
        </p>

        <div className="mt-8 mb-8 bg-white/60 p-6 rounded-lg max-w-lg mx-auto text-left shadow-inner">
          <h3 className="font-bold text-lg text-stone-700 border-b border-mint-200 pb-2 mb-4">Resumen de su Cita</h3>
          <div className="space-y-3 text-stone-600">
              <p><strong>Servicio:</strong> {details.service.name}</p>
              <p><strong>Fecha:</strong> {details.date}</p>
              <p><strong>Hora:</strong> {details.time}</p>
          </div>
        </div>
        
        <div className="mt-6 bg-mint-100 p-4 rounded-lg max-w-2xl mx-auto">
          <p className="text-sm text-mint-600 italic">"{message}"</p>
        </div>

        <p className="text-sm text-stone-500 mt-8">
          Recibirá una notificación por WhatsApp. También puede enviarse una copia de la confirmación a su correo.
        </p>
        
        <div className="mt-8 flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4">
          <a
            href={gmailUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-mint-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-mint-600 transition-transform hover:scale-105"
          >
            <MailIcon className="w-5 h-5" />
            Enviar Email de Confirmación
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-green-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-green-600 transition-transform hover:scale-105"
          >
            <WhatsAppIcon className="w-5 h-5" />
            Notificar por WhatsApp
          </a>
          <button 
            onClick={onNewBooking}
            className="w-full sm:w-auto bg-beige-300 text-stone-700 font-medium py-3 px-6 rounded-lg hover:bg-beige-300/80 transition"
          >
            Hacer Otra Reserva
          </button>
        </div>
      </div>
    </>
  );
};

export default Confirmation;