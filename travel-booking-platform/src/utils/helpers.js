import { format, addDays, isAfter, isBefore } from 'date-fns';

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export const formatDate = (date, formatStr = 'MMM dd, yyyy') => {
  return format(new Date(date), formatStr);
};

export const calculateTotal = (price, guests, nights = 1) => {
  const basePrice = price * guests * nights;
  const serviceFee = 25;
  const taxes = basePrice * 0.1; // 10% tax
  return basePrice + serviceFee + taxes;
};

export const generateDateRange = (startDate, endDate) => {
  const dates = [];
  let currentDate = new Date(startDate);
  const finalDate = new Date(endDate);

  while (currentDate <= finalDate) {
    dates.push(new Date(currentDate));
    currentDate = addDays(currentDate, 1);
  }

  return dates;
};

export const isDateAvailable = (date, unavailableDates) => {
  const checkDate = new Date(date);
  return !unavailableDates.some(unavailable => {
    const unavailableDate = new Date(unavailable);
    return checkDate.toDateString() === unavailableDate.toDateString();
  });
};