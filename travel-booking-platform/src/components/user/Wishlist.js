import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Heart, Trash2 } from 'lucide-react';

const Wishlist = () => {
  const { wishlist, dispatch } = useApp();

  const removeFromWishlist = (packageId) => {
    dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: packageId });
  };

  if (wishlist.length === 0) {
    return (
      <div className="wishlist-empty">
        <Heart className="empty-icon" />
        <h3>Your wishlist is empty</h3>
        <p>Start exploring and add some amazing destinations to your wishlist!</p>
        <Link to="/packages" className="btn btn-primary">
          Explore Packages
        </Link>
      </div>
    );
  }

  return (
    <div className="wishlist">
      <div className="wishlist-header">
        <h2>My Wishlist</h2>
        <p>{wishlist.length} {wishlist.length === 1 ? 'item' : 'items'}</p>
      </div>

      <div className="wishlist-grid">
        {wishlist.map((pkg) => (
          <div key={pkg.id} className="wishlist-item">
            <Link to={`/package/${pkg.id}`} className="item-image">
              <img src={pkg.images[0]} alt={pkg.name} />
            </Link>
            
            <div className="item-content">
              <div className="item-info">
                <h3>{pkg.name}</h3>
                <p className="location">{pkg.location}</p>
                <p className="price">${pkg.price} per person</p>
              </div>
              
              <div className="item-actions">
                <Link to={`/package/${pkg.id}`} className="btn btn-primary">
                  View Details
                </Link>
                <button
                  className="btn btn-outline remove-btn"
                  onClick={() => removeFromWishlist(pkg.id)}
                >
                  <Trash2 />
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;