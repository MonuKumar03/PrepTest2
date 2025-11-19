import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import UserProfile from '../components/user/UserProfile';
import Wishlist from '../components/user/Wishlist';
import BookingHistory from '../components/user/BookingHistory';
import { User, Heart, Calendar, Settings } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'bookings', label: 'My Bookings', icon: Calendar },
    { id: 'wishlist', label: 'Wishlist', icon: Heart },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return <UserProfile />;
      case 'bookings':
        return <BookingHistory />;
      case 'wishlist':
        return <Wishlist />;
      case 'settings':
        return <div>Settings Content</div>;
      default:
        return <UserProfile />;
    }
  };

  return (
    <div className="dashboard">
      <div className="container">
        <div className="dashboard-header">
          <h1>Welcome back, {user?.name}!</h1>
          <p>Manage your travel preferences and bookings</p>
        </div>

        <div className="dashboard-content">
          <div className="sidebar">
            <nav className="sidebar-nav">
              {tabs.map(tab => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    <Icon />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="main-content">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;