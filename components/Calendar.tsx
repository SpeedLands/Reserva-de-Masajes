
import React, { useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from './icons';

interface CalendarProps {
  selectedDate: Date | null;
  onDateSelect: (date: Date) => void;
}

const Calendar: React.FC<CalendarProps> = ({ selectedDate, onDateSelect }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const daysOfWeek = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
  const monthNames = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const monthName = monthNames[month];

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  // Adjust to make Monday the first day (0 = Sun, 1 = Mon, ..., 6 = Sat)
  const startingDay = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1; 
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const handleDayClick = (day: number) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const clickedDate = new Date(year, month, day);
    if (clickedDate >= today) {
      onDateSelect(clickedDate);
    }
  };

  const renderDays = () => {
    const days = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < startingDay; i++) {
      days.push(<div key={`empty-${i}`} className="p-2"></div>);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const dayDate = new Date(year, month, day);
      const isPast = dayDate < today;
      const isSelected = selectedDate &&
        dayDate.toDateString() === selectedDate.toDateString();

      const isDisabled = isPast;

      const baseClasses = "w-10 h-10 flex items-center justify-center rounded-full transition-colors duration-200 text-sm";
      const stateClasses = isDisabled
        ? 'text-gray-400 cursor-not-allowed'
        : isSelected
          ? 'bg-mint-500 text-white font-bold shadow-md'
          : 'hover:bg-mint-100 cursor-pointer text-stone-700';
      
      days.push(
        <div key={day} className="p-1 flex justify-center items-center">
            <button
            onClick={() => !isDisabled && handleDayClick(day)}
            disabled={isDisabled}
            className={`${baseClasses} ${stateClasses}`}
            >
            {day}
            </button>
        </div>
      );
    }
    return days;
  };

  return (
    <div className="bg-white/50 p-4 rounded-lg shadow-inner">
      <div className="flex justify-between items-center mb-4">
        <button onClick={handlePrevMonth} className="p-2 rounded-full hover:bg-mint-100 transition-colors">
          <ChevronLeftIcon className="w-6 h-6 text-mint-600" />
        </button>
        <div className="text-lg font-semibold text-stone-700 font-serif">
          {monthName} {year}
        </div>
        <button onClick={handleNextMonth} className="p-2 rounded-full hover:bg-mint-100 transition-colors">
          <ChevronRightIcon className="w-6 h-6 text-mint-600" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs text-stone-500 font-medium mb-2">
        {daysOfWeek.map(day => <div key={day}>{day}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-y-1">
        {renderDays()}
      </div>
    </div>
  );
};

export default Calendar;
