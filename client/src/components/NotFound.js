import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="container" style={{ padding: '100px 0', textAlign: 'center' }}>
      <h1 style={{ fontSize: '5rem', fontWeight: 900 }}>404</h1>
      <p style={{ fontSize: '1.2rem', marginBottom: '20px' }}>Page not found.</p>
      <Link to="/" className="btn-primary">Back to Home</Link>
    </div>
  );
};

export default NotFound;