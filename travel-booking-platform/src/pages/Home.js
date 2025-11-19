import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import SearchBar from '../components/common/SearchBar';
import DestinationGrid from '../components/destinations/DestinationGrid';
import { usePackages } from '../hooks/usePackages';
import { 
  TrendingUp, 
  Shield, 
  Globe, 
  Star,
  Calendar,
  Users,
  MapPin
} from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const { data: packagesData, isLoading } = usePackages('featured');
  const [searchParams, setSearchParams] = useState({
    destination: '',
    checkIn: '',
    checkOut: '',
    guests: 1
  });

  const features = [
    {
      icon: <Shield className="feature-icon" />,
      title: 'Secure Booking',
      description: 'Your payments and personal information are always protected'
    },
    {
      icon: <Globe className="feature-icon" />,
      title: 'Worldwide Destinations',
      description: 'Explore amazing places across the globe'
    },
    {
      icon: <TrendingUp className="feature-icon" />,
      title: 'Best Price Guarantee',
      description: 'Find a lower price? We\'ll match it!'
    },
    {
      icon: <Star className="feature-icon" />,
      title: '24/7 Support',
      description: 'Our travel experts are here to help anytime'
    }
  ];

  const stats = [
    { number: '50K+', label: 'Happy Travelers' },
    { number: '100+', label: 'Destinations' },
    { number: '4.9', label: 'Average Rating' },
    { number: '24/7', label: 'Customer Support' }
  ];

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchParams.destination) params.append('destination', searchParams.destination);
    if (searchParams.checkIn) params.append('checkIn', searchParams.checkIn);
    navigate(`/packages?${params.toString()}`);
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <motion.div 
            className="hero-content"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="hero-title">
              Discover Your Perfect
              <span className="highlight"> Getaway</span>
            </h1>
            <p className="hero-subtitle">
              Explore incredible destinations with exclusive deals and personalized travel experiences
            </p>
            
            {/* Search Bar */}
            <div className="search-container">
              <SearchBar 
                searchParams={searchParams}
                onSearchParamsChange={setSearchParams}
                onSearch={handleSearch}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="stat-card"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.5 }}
              >
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="section-title">Why Choose TravelBook?</h2>
            <p className="section-subtitle">We're committed to making your travel experience exceptional</p>
          </motion.div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="feature-card"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.6 }}
                whileHover={{ y: -5 }}
              >
                <div className="feature-icon-wrapper">
                  {feature.icon}
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Packages */}
      <section className="featured-packages">
        <div className="container">
          <div className="section-header">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h2 className="section-title">Featured Destinations</h2>
              <p className="section-subtitle">Handpicked experiences for unforgettable journeys</p>
            </motion.div>
            <motion.button
              className="btn btn-outline"
              onClick={() => navigate('/packages')}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              View All Packages
            </motion.button>
          </div>
          <DestinationGrid 
            packages={packagesData?.data} 
            loading={isLoading}
          />
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="container">
          <div className="newsletter-content">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h2>Get Exclusive Travel Deals</h2>
              <p>Subscribe to our newsletter and be the first to know about special offers</p>
            </motion.div>
            <motion.div
              className="newsletter-form"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="form-control"
              />
              <button className="btn btn-primary">Subscribe</button>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;