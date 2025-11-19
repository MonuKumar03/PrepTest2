import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Search, User, Heart, LogOut, Menu, X } from 'lucide-react';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/packages?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <span className="logo-icon">✈️</span>
            TravelBook
          </Link>

          {/* Desktop Navigation */}
          <nav className="nav-desktop">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/packages" className="nav-link">Packages</Link>
            <Link to="/contact" className="nav-link">Contact</Link>
          </nav>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="search-form">
            <div className="search-input-wrapper">
              <Search className="search-icon" />
              <input
                type="text"
                placeholder="Search destinations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </div>
          </form>

          {/* User Actions */}
          <div className="user-actions">
            {user ? (
              <>
                <Link to="/dashboard/wishlist" className="icon-btn">
                  <Heart />
                </Link>
                <div className="user-menu">
                  <button className="user-btn">
                    <User />
                    <span>{user.name}</span>
                  </button>
                  <div className="dropdown-menu">
                    <Link to="/dashboard" className="dropdown-item">Dashboard</Link>
                    <Link to="/dashboard/bookings" className="dropdown-item">My Bookings</Link>
                    <Link to="/dashboard/profile" className="dropdown-item">Profile</Link>
                    <button onClick={handleLogout} className="dropdown-item logout">
                      <LogOut />
                      Logout
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <Link to="/login" className="btn btn-primary">Login</Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="nav-mobile">
            <Link to="/" className="nav-link" onClick={() => setIsMenuOpen(false)}>Home</Link>
            <Link to="/packages" className="nav-link" onClick={() => setIsMenuOpen(false)}>Packages</Link>
            <Link to="/contact" className="nav-link" onClick={() => setIsMenuOpen(false)}>Contact</Link>
            {!user && (
              <Link to="/login" className="nav-link" onClick={() => setIsMenuOpen(false)}>Login</Link>
            )}
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;