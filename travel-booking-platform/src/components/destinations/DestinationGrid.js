import React from 'react';
import DestinationCard from './DestinationCard';
import LoadingSpinner from '../common/LoadingSpinner';

const DestinationGrid = ({ packages, loading, error }) => {
  if (loading) {
    return (
      <div className="destination-grid-loading">
        <LoadingSpinner />
        <p>Loading amazing destinations...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="destination-grid-error">
        <p>Sorry, we couldn't load the destinations. Please try again.</p>
      </div>
    );
  }

  if (!packages || packages.length === 0) {
    return (
      <div className="destination-grid-empty">
        <p>No destinations found matching your criteria.</p>
      </div>
    );
  }

  return (
    <div className="destination-grid">
      {packages.map((pkg) => (
        <DestinationCard key={pkg.id} package={pkg} />
      ))}
    </div>
  );
};

export default DestinationGrid;