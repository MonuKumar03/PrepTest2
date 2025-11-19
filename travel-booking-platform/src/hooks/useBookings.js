import { useMutation, useQuery, useQueryClient } from 'react-query';
import { apiService } from '../services/api';
import toast from 'react-hot-toast';

export const useBookings = () => {
  const queryClient = useQueryClient();

  const createBooking = useMutation(
    (bookingData) => apiService.createBooking(bookingData),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('bookings');
        toast.success('Booking confirmed successfully!');
      },
      onError: (error) => {
        toast.error('Booking failed. Please try again.');
      },
    }
  );

  const getUserBookings = (userId) => 
    useQuery(
      ['bookings', userId],
      () => apiService.getUserBookings(userId),
      {
        enabled: !!userId,
      }
    );

  return {
    createBooking: createBooking.mutateAsync,
    isLoading: createBooking.isLoading,
    getUserBookings,
  };
};