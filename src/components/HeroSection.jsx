import React from 'react';
import { Button } from 'antd';
import { PlayCircleOutlined, PlusOutlined } from '@ant-design/icons';
import heroBanner from '../assets/hero-banner.jpg';

const HeroSection = () => {
  return (
    <section 
      className="hero-section"
      style={{ backgroundImage: `url(${heroBanner})` }}
    >
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title">The Last Kingdom</h1>
        <p className="hero-description">
          A show of heroic deeds and epic battles with a thematic depth that examines politics, religion, warfare, courage, love, loyalty and our universal search for identity.
        </p>
        <div className="hero-buttons">
          <Button 
            type="primary" 
            size="large" 
            icon={<PlayCircleOutlined />}
            className="hero-button primary"
            style={{
              background: '#fff',
              border: 'none',
              color: '#000',
              fontWeight: '600'
            }}
          >
            Play
          </Button>
          <Button 
            size="large" 
            icon={<PlusOutlined />}
            className="hero-button secondary"
            style={{
              background: 'rgba(255,255,255,0.3)',
              border: 'none',
              color: '#fff',
              fontWeight: '600'
            }}
          >
            My List
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;