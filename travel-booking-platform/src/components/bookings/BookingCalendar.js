import React from 'react';
import { format, addDays, isAfter, isBefore } from 'date-fns';

const BookingCalendar = ({ selectedDate, onDateChange, unavailableDates = [] }) => {
  const today = new Date();
  const nextMonth = addDays(today, 30);

  const generateCalendarDays = () => {
    const days = [];
    let currentDate = new Date(today);
    
    while (currentDate <= nextMonth) {
      days.push(new Date(currentDate));
      currentDate = addDays(currentDate, 1);
    }
    
    return days;
  };

  const calendarDays = generateCalendarDays();

  const isDateAvailable = (date) => {
    const checkDate = new Date(date);
    return !unavailableDates.some(unavailable => {
      const unavailableDate = new Date(unavailable);
      return checkDate.toDateString() === unavailableDate.toDateString();
    });
  };

  const handleDateSelect = (date) => {
    if (isDateAvailable(date)) {
      onDateChange(format(date, 'yyyy-MM-dd'));
    }
  };

  return (
    <div className="booking-calendar">
      <div className="calendar-header">
        <h4>Select Date</h4>
        <p>Choose your travel date</p>
      </div>
      
      <div className="calendar-grid">
        {calendarDays.map((date) => {
          const isUnavailable = !isDateAvailable(date);
          const isSelected = selectedDate === format(date, 'yyyy-MM-dd');
          const isPast = isBefore(date, today);

          return (
            <button
              key={date.toISOString()}
              className={`calendar-day ${isSelected ? 'selected' : ''} ${isUnavailable || isPast ? 'unavailable' : ''}`}
              onClick={() => handleDateSelect(date)}
              disabled={isUnavailable || isPast}
            >
              <span className="day-number">{format(date, 'd')}</span>
              <span className="day-name">{format(date, 'EEE')}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default BookingCalendar;