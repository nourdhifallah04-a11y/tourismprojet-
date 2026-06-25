import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Reservation.css';

const Reservation = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', date: '', guests: 1 });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Reservation confirmed!');
    navigate('/');
  };

  return (
    <div className="reservation-page container">
      <h1 className="section-title">Book Your Trip</h1>
      <form className="reservation-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Full Name</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Travel Date</label>
          <input type="date" name="date" value={formData.date} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Number of Guests</label>
          <input type="number" name="guests" min="1" max="10" value={formData.guests} onChange={handleChange} required />
        </div>
        <button type="submit" className="btn-primary">Confirm Reservation</button>
      </form>
    </div>
  );
};

export default Reservation;