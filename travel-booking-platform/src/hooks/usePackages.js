import { useQuery } from 'react-query';
import { apiService } from '../services/api';

export const usePackages = (type = 'all', filters = {}) => {
  return useQuery(
    ['packages', type, filters],
    () => apiService.getPackages(filters)
  );
};