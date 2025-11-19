import React from 'react';
import { CATEGORIES, SORT_OPTIONS, PRICE_RANGES } from '../../utils/constants';
import { X } from 'lucide-react';

const DestinationFilter = ({ filters, onFilterChange, onClearFilters }) => {
  const handlePriceRangeChange = (min, max) => {
    onFilterChange({ priceRange: [min, max] });
  };

  const handleCategoryChange = (category) => {
    onFilterChange({ category });
  };

  const handleRatingChange = (rating) => {
    onFilterChange({ rating });
  };

  const handleSortChange = (sortBy) => {
    onFilterChange({ sortBy });
  };

  return (
    <div className="destination-filter">
      <div className="filter-header">
        <h3>Filters</h3>
        <button className="clear-filters" onClick={onClearFilters}>
          <X />
          Clear All
        </button>
      </div>

      {/* Sort By */}
      <div className="filter-group">
        <label className="filter-label">Sort By</label>
        <select
          value={filters.sortBy}
          onChange={(e) => handleSortChange(e.target.value)}
          className="filter-select"
        >
          {SORT_OPTIONS.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {/* Categories */}
      <div className="filter-group">
        <label className="filter-label">Categories</label>
        <div className="category-options">
          {CATEGORIES.map(category => (
            <button
              key={category.value}
              className={`category-btn ${filters.category === category.value ? 'active' : ''}`}
              onClick={() => handleCategoryChange(category.value)}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="filter-group">
        <label className="filter-label">Price Range</label>
        <div className="price-options">
          {PRICE_RANGES.map((range, index) => (
            <button
              key={index}
              className={`price-btn ${filters.priceRange[0] === range.min && filters.priceRange[1] === range.max ? 'active' : ''}`}
              onClick={() => handlePriceRangeChange(range.min, range.max)}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div className="filter-group">
        <label className="filter-label">Minimum Rating</label>
        <div className="rating-options">
          {[4, 3, 2, 1, 0].map(rating => (
            <button
              key={rating}
              className={`rating-btn ${filters.rating === rating ? 'active' : ''}`}
              onClick={() => handleRatingChange(rating)}
            >
              {rating === 0 ? 'Any rating' : `${rating}+ stars`}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DestinationFilter;