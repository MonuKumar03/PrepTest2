import React from 'react';
import { Search, Calendar, Users, MapPin } from 'lucide-react';

const SearchBar = ({ searchParams, onSearchParamsChange, onSearch }) => {
  return (
    <div className="search-bar">
      <div className="search-input-group">
        <div className="search-input">
          <MapPin className="search-icon" />
          <input
            type="text"
            placeholder="Where do you want to go?"
            value={searchParams.destination}
            onChange={(e) => onSearchParamsChange({
              ...searchParams,
              destination: e.target.value
            })}
          />
        </div>
        
        <div className="search-input">
          <Calendar className="search-icon" />
          <input
            type="date"
            value={searchParams.checkIn}
            onChange={(e) => onSearchParamsChange({
              ...searchParams,
              checkIn: e.target.value
            })}
          />
        </div>
        
        <div className="search-input">
          <Calendar className="search-icon" />
          <input
            type="date"
            value={searchParams.checkOut}
            onChange={(e) => onSearchParamsChange({
              ...searchParams,
              checkOut: e.target.value
            })}
          />
        </div>
        
        <div className="search-input">
          <Users className="search-icon" />
          <select
            value={searchParams.guests}
            onChange={(e) => onSearchParamsChange({
              ...searchParams,
              guests: parseInt(e.target.value)
            })}
          >
            {[1,2,3,4,5,6].map(num => (
              <option key={num} value={num}>
                {num} {num === 1 ? 'Guest' : 'Guests'}
              </option>
            ))}
          </select>
        </div>
        
        <button className="search-btn" onClick={onSearch}>
          <Search className="btn-icon" />
          Search
        </button>
      </div>
    </div>
  );
};

export default SearchBar;