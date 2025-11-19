import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Heart, MapPin, Users, Calendar } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import toast from 'react-hot-toast';

const DestinationCard = ({ package: pkg }) => {
  const { user } = useAuth();
  const { dispatch } = useApp();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      toast.error('Please login to add to wishlist');
      return;
    }

    if (isWishlisted) {
      dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: pkg.id });
      toast.success('Removed from wishlist');
    } else {
      dispatch({ type: 'ADD_TO_WISHLIST', payload: pkg });
      toast.success('Added to wishlist!');
    }
    setIsWishlisted(!isWishlisted);
  };

  // Extract numeric duration for display
  const getNumericDuration = (duration) => {
    const match = duration.match(/(\d+)/);
    return match ? parseInt(match[1]) : 0;
  };

  return (
    <motion.div
      className="destination-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <Link to={`/package/${pkg.id}`} className="card-link">
        <div className="card-image">
          {!imageLoaded && <div className="image-skeleton"></div>}
          <img
            src={pkg.images?.[0] || '/default-package.jpg'}
            alt={pkg.name}
            onLoad={() => setImageLoaded(true)}
            style={{ display: imageLoaded ? 'block' : 'none' }}
          />
          <button
            className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
            onClick={handleWishlist}
          >
            <Heart fill={isWishlisted ? 'currentColor' : 'none'} />
          </button>
        </div>

        <div className="card-content">
          <div className="card-header">
            <h3 className="card-title">{pkg.name}</h3>
            <div className="rating">
              <Star className="star-icon" fill="currentColor" />
              <span>{pkg.rating || 4.5}</span>
              <span className="review-count">({pkg.reviewCount || 50})</span>
            </div>
          </div>

          <div className="card-location">
            <MapPin className="location-icon" />
            <span>{pkg.location || 'Various Locations'}</span>
          </div>

          <p className="card-description">{pkg.description}</p>

          <div className="card-features">
            <div className="feature">
              <Users className="feature-icon" />
              <span>Up to {pkg.maxGuests || 4} guests</span>
            </div>
            <div className="feature">
              <Calendar className="feature-icon" />
              <span>{pkg.duration}</span>
            </div>
          </div>

          <div className="card-footer">
            <div className="price-section">
              <div className="current-price">${pkg.price.toLocaleString()}</div>
              <div className="price-note">per package</div>
            </div>
            <button className="book-btn">View Details</button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default DestinationCard;