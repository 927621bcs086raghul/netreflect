import React, { useState, useEffect } from 'react';
import { Input, Avatar, Dropdown } from 'antd';
import { SearchOutlined, UserOutlined, BellOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const userMenuItems = [
    {
      key: '1',
      label: <Link to="/profile">Manage Profiles</Link>,
    },
    {
      key: '2',
      label: 'Account',
    },
    {
      key: '3',
      label: 'Help Center',
    },
    {
      key: '4',
      label: 'Sign out',
    },
  ];

  return (
    <header className={`netrelect-header ${scrolled ? 'scrolled' : ''}`}>
      <nav className="netrelect-nav">
        <div style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
          <a href="/" className="netrelect-logo">
            NETRELECT
          </a>
          <div className="netrelect-nav-links">
            <Link to="/" className="netrelect-nav-link">Home</Link>
            <Link to="/tv-shows" className="netrelect-nav-link">TV Shows</Link>
            <Link to="/movies" className="netrelect-nav-link">Movies</Link>
            <a href="/new" className="netrelect-nav-link">New & Popular</a>
            <a href="/my-list" className="netrelect-nav-link">My List</a>
          </div>
        </div>
        
        <div className="netrelect-user-section">
          <Input
            placeholder="Search titles..."
            prefix={<SearchOutlined style={{ color: '#ccc' }} />}
            className="search-input"
            style={{ 
              width: 250, 
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.3)',
              color: '#fff'
            }}
          />
          <BellOutlined style={{ color: '#fff', fontSize: '18px', cursor: 'pointer' }} />
          <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
            <Avatar 
              size="small" 
              icon={<UserOutlined />} 
              style={{ 
                backgroundColor: '#e50914', 
                cursor: 'pointer' 
              }} 
            />
          </Dropdown>
        </div>
      </nav>
    </header>
  );
};

export default Header;