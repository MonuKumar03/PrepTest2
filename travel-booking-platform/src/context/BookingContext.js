import React, { createContext, useContext, useReducer } from 'react';

const BookingContext = createContext();

const bookingReducer = (state, action) => {
  switch (action.type) {
    case 'SET_BOOKING':
      return { ...state, ...action.payload };
    case 'CLEAR_BOOKING':
      return {};
    default:
      return state;
  }
};

export const BookingProvider = ({ children }) => {
  const [booking, dispatch] = useReducer(bookingReducer, {});

  return (
    <BookingContext.Provider value={{ booking, dispatch }}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};