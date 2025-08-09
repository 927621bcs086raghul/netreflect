import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Button } from 'antd';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#000',
      color: '#fff',
      textAlign: 'center'
    }}>
      <div>
        <h1 style={{ fontSize: '72px', fontWeight: 'bold', marginBottom: '20px', color: '#e50914' }}>
          404
        </h1>
        <p style={{ fontSize: '24px', marginBottom: '30px', color: '#ccc' }}>
          Lost your way? This page doesn't exist.
        </p>
        <Button 
          type="primary" 
          size="large"
          href="/"
          style={{
            background: '#e50914',
            border: 'none',
            fontWeight: '600'
          }}
        >
          Go Home
        </Button>
      </div>
    </div>
  );
};

export default NotFound;