import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from 'react-query';
import { motion } from 'framer-motion';
import { 
  Star, 
  MapPin, 
  Calendar, 
  Users, 
  Shield,
  Heart,
  Share2,
  Check
} from 'lucide-react';
import { apiService } from '../services/api';
import BookingCalendar from '../components/bookings/BookingCalendar';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const PackageDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [selectedDate, setSelectedDate] = useState('');
  const [guests, setGuests] = useState(1);
  const [activeTab, setActiveTab] = useState('overview');

  const { data: packageData, isLoading } = useQuery(
    ['package', id],
    () => apiService.getPackageById(id),
    {
      enabled: !!id,
    }
  );

  const handleBookNow = () => {
    if (!user) {
      toast.error('Please login to book a package');
      navigate('/login');
      return;
    }
    navigate(`/booking/${id}?date=${selectedDate}&guests=${guests}`);
  };

  const handleAddToWishlist = () => {
    if (!user) {
      toast.error('Please login to add to wishlist');
      return;
    }
    toast.success('Added to wishlist!');
  };

  if (isLoading) return <div className="loading">Loading...</div>;
  if (!packageData) return <div className="error">Package not found</div>;

  const pkg = packageData.data;

  return (
    <div className="package-detail">
      {/* Image Gallery */}
      <section className="package-gallery">
        <div className="container">
          <div className="gallery-grid">
            <div className="main-image">
              <img src={pkg.images?.[0] || '/default-package.jpg'} alt={pkg.name} />
            </div>
            <div className="thumbnail-grid">
              {pkg.images?.slice(1, 5).map((image, index) => (
                <div key={index} className="thumbnail">
                  <img src={image} alt={`${pkg.name} ${index + 1}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Package Info */}
      <section className="package-info">
        <div className="container">
          <div className="info-grid">
            <div className="main-content">
              <div className="package-header">
                <h1>{pkg.name}</h1>
                <div className="action-buttons">
                  <button className="icon-btn" onClick={handleAddToWishlist}>
                    <Heart />
                  </button>
                  <button className="icon-btn">
                    <Share2 />
                  </button>
                </div>
              </div>

              <div className="package-meta">
                <div className="rating">
                  <Star className="star filled" />
                  <span>{pkg.rating || 4.5}</span>
                  <span>({pkg.reviewCount || 50} reviews)</span>
                </div>
                <div className="location">
                  <MapPin className="icon" />
                  <span>{pkg.location || 'Various Locations'}</span>
                </div>
              </div>

              {/* Tabs */}
              <div className="tabs">
                <button 
                  className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
                  onClick={() => setActiveTab('overview')}
                >
                  Overview
                </button>
                <button 
                  className={`tab ${activeTab === 'inclusions' ? 'active' : ''}`}
                  onClick={() => setActiveTab('inclusions')}
                >
                  Inclusions
                </button>
              </div>

              {/* Tab Content */}
              <div className="tab-content">
                {activeTab === 'overview' && (
                  <div className="overview">
                    <p>{pkg.description}</p>
                    <div className="package-details">
                      <h3>Package Details</h3>
                      <div className="detail-item">
                        <Calendar className="detail-icon" />
                        <div>
                          <strong>Duration:</strong>
                          <span>{pkg.duration}</span>
                        </div>
                      </div>
                      <div className="detail-item">
                        <Users className="detail-icon" />
                        <div>
                          <strong>Maximum Guests:</strong>
                          <span>{pkg.maxGuests || 4} people</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                {activeTab === 'inclusions' && (
                  <div className="inclusions">
                    <h3>What's Included</h3>
                    <div className="inclusions-list">
                      {pkg.inclusions?.map((inclusion, index) => (
                        <div key={index} className="inclusion-item">
                          <Check className="check-icon" />
                          <span>{inclusion}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Booking Widget */}
            <div className="booking-widget">
              <motion.div 
                className="widget-card"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <div className="price-section">
                  <div className="price">${pkg.price.toLocaleString()}</div>
                  <div className="price-note">per package</div>
                </div>

                <div className="booking-form">
                  <div className="form-group">
                    <label>Select Date</label>
                    <BookingCalendar 
                      selectedDate={selectedDate}
                      onDateChange={setSelectedDate}
                      unavailableDates={[]}
                    />
                  </div>

                  <div className="form-group">
                    <label>Number of Guests</label>
                    <div className="guests-selector">
                      <button 
                        onClick={() => setGuests(Math.max(1, guests - 1))}
                        disabled={guests <= 1}
                      >
                        -
                      </button>
                      <span>{guests} {guests === 1 ? 'Guest' : 'Guests'}</span>
                      <button 
                        onClick={() => setGuests(guests + 1)}
                        disabled={guests >= (pkg.maxGuests || 4)}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="price-breakdown">
                    <div className="price-item">
                      <span>Package price</span>
                      <span>${pkg.price.toLocaleString()}</span>
                    </div>
                    <div className="price-item">
                      <span>Service fee</span>
                      <span>$2,500</span>
                    </div>
                    <div className="price-total">
                      <span>Total</span>
                      <span>${(pkg.price + 2500).toLocaleString()}</span>
                    </div>
                  </div>

                  <button 
                    className="book-btn"
                    onClick={handleBookNow}
                    disabled={!selectedDate}
                  >
                    Book Now
                  </button>

                  <div className="security-note">
                    <Shield className="icon" />
                    <span>Your booking is protected and secure</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PackageDetail;
