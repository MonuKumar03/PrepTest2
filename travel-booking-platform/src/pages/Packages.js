import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import DestinationGrid from '../components/destinations/DestinationGrid';
import DestinationFilter from '../components/destinations/DestinationFilter';
import { usePackages } from '../hooks/usePackages';
import { Filter, Grid, List } from 'lucide-react';

const Packages = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    priceRange: [0, 5000],
    rating: 0,
    sortBy: 'featured'
  });
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState('grid');

  const { data: packagesData, isLoading } = usePackages('all', filters);

  useEffect(() => {
    const newSearchParams = new URLSearchParams();
    if (filters.search) newSearchParams.set('search', filters.search);
    if (filters.category) newSearchParams.set('category', filters.category);
    setSearchParams(newSearchParams);
  }, [filters, setSearchParams]);

  const handleFilterChange = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      category: '',
      priceRange: [0, 5000],
      rating: 0,
      sortBy: 'featured'
    });
  };

  return (
    <div className="packages-page">
      <div className="container">
        <div className="page-header">
          <h1>Travel Packages</h1>
          <p>Discover amazing destinations for your next adventure</p>
        </div>

        <div className="packages-controls">
          <div className="controls-left">
            <button
              className={`view-toggle ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
            >
              <Grid />
            </button>
            <button
              className={`view-toggle ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
            >
              <List />
            </button>
          </div>

          <div className="controls-right">
            <button
              className="filter-toggle"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter />
              Filters
            </button>
          </div>
        </div>

        <div className="packages-content">
          {showFilters && (
            <div className="filters-sidebar">
              <DestinationFilter
                filters={filters}
                onFilterChange={handleFilterChange}
                onClearFilters={clearFilters}
              />
            </div>
          )}

          <div className="packages-main">
            <DestinationGrid
              packages={packagesData?.data}
              loading={isLoading}
              viewMode={viewMode}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Packages;