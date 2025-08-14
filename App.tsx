
import React, { useState } from 'react';
import { BookingDetails, Service } from './types';
import Header from './components/Header';
import Calendar from './components/Calendar';
import TimeSlots from './components/TimeSlots';
import BookingForm from './components/BookingForm';
import Confirmation from './components/Confirmation';
import { SERVICES } from './constants';
import { generateConfirmationMessage } from './services/geminiService';

type AppStep = 'select_datetime' | 'fill_form' | 'confirming' | 'confirmed';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>('select_datetime');
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [bookingDetails, setBookingDetails] = useState<BookingDetails | null>(null);
  const [confirmationMessage, setConfirmationMessage] = useState<string>('');

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    setSelectedTime(null); // Reset time when a new date is selected
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    setStep('fill_form');
  };

  const handleFormSubmit = async (details: { name: string; email: string; phone: string; service: Service; }) => {
    if (!selectedDate || !selectedTime) return;

    const fullBookingDetails: BookingDetails = {
        ...details,
        date: selectedDate.toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
        time: selectedTime
    };
    setBookingDetails(fullBookingDetails);
    setStep('confirming');

    try {
        const message = await generateConfirmationMessage(fullBookingDetails);
        setConfirmationMessage(message);
    } catch (error) {
        console.error("Failed to generate confirmation message:", error);
        setConfirmationMessage("Hubo un error al generar la confirmación. Por favor, contacte con nosotros directamente. Su cita para el " + fullBookingDetails.date + " a las " + fullBookingDetails.time + " ha sido registrada.");
    } finally {
        setStep('confirmed');
    }
  };
  
  const handleBackToSelection = () => {
    setStep('select_datetime');
    setSelectedDate(null);
    setSelectedTime(null);
  };

  const handleReset = () => {
    setStep('select_datetime');
    setSelectedDate(null);
    setSelectedTime(null);
    setBookingDetails(null);
    setConfirmationMessage('');
  };

  const renderStep = () => {
    switch (step) {
      case 'select_datetime':
        return (
          <div className="flex flex-col md:flex-row gap-8 lg:gap-12">
            <div className="flex-1">
              <h2 className="text-2xl font-serif text-stone-700 mb-4">1. Seleccione una Fecha</h2>
              <Calendar onDateSelect={handleDateSelect} selectedDate={selectedDate} />
            </div>
            {selectedDate && (
              <div className="w-full md:w-1/3">
                <h2 className="text-2xl font-serif text-stone-700 mb-4">2. Elija una Hora</h2>
                <TimeSlots selectedDate={selectedDate} onTimeSelect={handleTimeSelect} selectedTime={selectedTime} />
              </div>
            )}
          </div>
        );
      case 'fill_form':
        return (
          <BookingForm 
            services={SERVICES} 
            onSubmit={handleFormSubmit}
            onBack={handleBackToSelection}
          />
        );
      case 'confirming':
        return (
             <div className="text-center py-20">
                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-mint-500 mx-auto"></div>
                <p className="mt-6 text-xl font-serif text-stone-700">Confirmando su cita...</p>
                <p className="text-stone-500">Estamos preparando todo para usted.</p>
            </div>
        );
      case 'confirmed':
        return (
            bookingDetails && <Confirmation details={bookingDetails} message={confirmationMessage} onNewBooking={handleReset} />
        );
    }
  };

  return (
    <div className="bg-beige-100 min-h-screen font-sans text-stone-800">
      <Header />
      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-4xl mx-auto bg-beige-200 p-6 sm:p-8 rounded-2xl shadow-lg">
            {renderStep()}
        </div>
      </main>
      <footer className="text-center py-6 text-stone-500 text-sm">
        <p>Serenity Flow &copy; {new Date().getFullYear()}. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
};

export default App;
