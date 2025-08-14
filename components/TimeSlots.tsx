
import React from 'react';
import { AVAILABLE_TIMES } from '../constants';

interface TimeSlotsProps {
  selectedDate: Date;
  selectedTime: string | null;
  onTimeSelect: (time: string) => void;
}

const TimeSlots: React.FC<TimeSlotsProps> = ({ selectedDate, selectedTime, onTimeSelect }) => {
    // In a real app, this would fetch available slots for the selectedDate
    const availableSlots = AVAILABLE_TIMES;

    return (
        <div className="bg-white/50 p-4 rounded-lg shadow-inner h-full">
            <p className="text-center font-medium text-stone-600 mb-4">
                {selectedDate.toLocaleDateString('es-ES', { weekday: 'long', month: 'long', day: 'numeric' })}
            </p>
            <div className="grid grid-cols-2 gap-3">
                {availableSlots.map(time => {
                    const isSelected = time === selectedTime;
                    const baseClasses = "w-full p-3 rounded-lg border text-center transition-all duration-200 cursor-pointer text-sm font-medium";
                    const stateClasses = isSelected
                        ? 'bg-mint-500 text-white border-mint-600 shadow-md transform scale-105'
                        : 'bg-beige-100 border-beige-300 hover:border-mint-400 hover:bg-mint-100 text-stone-700';
                    
                    return (
                        <button
                            key={time}
                            onClick={() => onTimeSelect(time)}
                            className={`${baseClasses} ${stateClasses}`}
                        >
                            {time}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default TimeSlots;
