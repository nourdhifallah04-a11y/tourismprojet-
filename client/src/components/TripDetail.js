import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './TripDetail.css';

const tripData = {
  1: { id: 1, name: 'Carthage', region: 'Tunis', description: 'Explore the ancient ruins of Carthage, a UNESCO World Heritage site.', price: '€420', image: 'https://images.unsplash.com/photo-1567690187548-f07b1d7bf5a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80' },
  2: { id: 2, name: 'Sidi Bou Saïd', region: 'Tunis', description: 'Stroll through the charming blue and white streets of this picturesque village.', price: '€350', image: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80' },
  3: { id: 3, name: 'Djerba', region: 'Medenine', description: 'Relax on the beautiful beaches of Djerba and explore its unique culture.', price: '€550', image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80' },
  4: { id: 4, name: 'Tozeur', region: 'Tozeur', description: 'Discover the oasis city of Tozeur and the stunning Sahara desert.', price: '€480', image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80' },
};

const TripDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [trip, setTrip] = useState(null);

  useEffect(() => {
    setTrip(tripData[id]);
  }, [id]);

  if (!trip) return <div className="container" style={{ padding: '60px 0' }}><p>Loading...</p></div>;

  return (
    <div className="trip-detail container">
      <div className="trip-image" style={{ backgroundImage: `url(${trip.image})` }}></div>
      <div className="trip-info">
        <h1>{trip.name}</h1>
        <p className="trip-region">{trip.region}</p>
        <p className="trip-description">{trip.description}</p>
        <p className="trip-price">{trip.price}</p>
        <button className="btn-primary" onClick={() => navigate('/reservation')}>Book Now</button>
      </div>
    </div>
  );
};

export default TripDetail;