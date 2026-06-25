import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from './SearchBar';
import './Home.css';

const heroImages = [
  'https://www.easyjet.com/ejcms/cache/medialibrary/Images/JSS/Destinations/Hero/tunisia_3840x2106.jpg?mw=1440&hash=ABB5F7053E8B755E31FE022377CB976D2EEA07D6',
  'https://i.pinimg.com/1200x/82/d5/e7/82d5e728e58a30bf52fdad9c8d29b70e.jpg',
  'https://cdn.generationvoyage.fr/2025/04/Musee-Dar-Khadija-a-Hammamet-Tunisie.jpeg',
];

const destinations = [
  { id: 1, country: 'Tunisie', title: 'Sidi Bou Saïd', reviews: '24 Reviews', image: heroImages[0], tag: 'Best Offers' },
  { id: 2, country: 'Tunisie', title: 'Djerba la Douce', reviews: '18 Reviews', image: heroImages[1], tag: 'Straight Tour' },
  { id: 3, country: 'Tunisie', title: 'Tozeur & Oasis', reviews: '32 Reviews', image: heroImages[2], tag: '4 Night Tour' },
];

const Home = () => {
  const navigate = useNavigate();
  const [searchData, setSearchData] = useState({ where: '', when: '', type: '' });
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('flights');

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/destinations?where=${searchData.where}&when=${searchData.when}&type=${searchData.type}`);
  };

  return (
    <div className="home-travel-agency">
      
      {/* ===== SECTION HERO STYLE IMAGE ===== */}
      <section className="hero-section" style={{ backgroundImage: `url(${heroImages[currentImageIndex]})` }}>
        <div className="hero-light-overlay"></div>
        <div className="hero-container">
          <div className="hero-text-box">
            <span className="hero-welcome">Welcome To Our</span>
            <h1>DiscoverTunisia</h1>
            <p>Découvrez la Tunisie à travers des circuits uniques, des hôtels d'exception et des paysages à couper le souffle.</p>
          </div>

          {/* Sélecteur d'onglets sur la barre de recherche */}
          <div className="search-tabs-box">
            <div className="search-tabs-header">
              <button className={`tab-btn ${activeTab === 'flights' ? 'active' : ''}`} onClick={() => setActiveTab('flights')}>✈ Flights</button>
              <button className={`tab-btn ${activeTab === 'hotels' ? 'active' : ''}`} onClick={() => setActiveTab('hotels')}>🏨 Hotels</button>
              <button className={`tab-btn ${activeTab === 'cars' ? 'active' : ''}`} onClick={() => setActiveTab('cars')}>🚗 Cars</button>
              <button className={`tab-btn ${activeTab === 'tours' ? 'active' : ''}`} onClick={() => setActiveTab('tours')}>🏝 Tours</button>
            </div>
            <div className="search-tabs-body">
              <SearchBar searchData={searchData} setSearchData={setSearchData} onSearch={handleSearch} />
            </div>
          </div>
        </div>
      </section>

      {/* ===== SECTION POURQUOI NOUS CHOISIR ===== */}
      <section className="features-section">
        <div className="section-title-block">
          <h2>WHY WE ARE THE BEST</h2>
          <p>Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat.</p>
        </div>
        <div className="features-grid container">
          <div className="feature-item">
            <div className="feature-icon">🌍</div>
            <h3>Amazing Travel</h3>
            <p>Des itinéraires sur-mesure pour explorer le Sahara ou les côtes tunisiennes.</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">🔍</div>
            <h3>Discover</h3>
            <p>Trouvez des joyaux cachés et vivez une immersion culturelle totale.</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">📅</div>
            <h3>Book Your Trip</h3>
            <p>Une réservation simple, rapide et entièrement sécurisée en quelques clics.</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">💬</div>
            <h3>Nice Support</h3>
            <p>Notre équipe locale est à votre entière disposition 24h/7 pour vous guider.</p>
          </div>
        </div>
      </section>

      {/* ===== BANNIÈRE INTERMÉDIAIRE PROMO (Caucasus Style) ===== */}
      <section className="promo-banner-section">
        <div className="promo-container container">
          <div className="promo-left">
            <h2>Tunisia Desert Vacation Packages</h2>
            <p>Vivez une aventure inoubliable au cœur des dunes de Douz et des décors de Star Wars.</p>
            <span className="promo-price">From Ksar Ghilane <strong>$159.00</strong> person</span>
          </div>
          <div className="promo-right">
            <button className="btn-coral">DETAILS</button>
          </div>
        </div>
      </section>

      {/* ===== SECTION POPULAR DESTINATIONS (Cruises Style) ===== */}
      <section className="popular-section container">
        <div className="section-title-block">
          <h2>POPULAR DESTINATIONS</h2>
          <p>Explorez nos sélections les plus demandées cette semaine pour des vacances parfaites.</p>
        </div>

        <div className="destinations-image-grid">
          {destinations.map((dest) => (
            <div key={dest.id} className="agency-card" onClick={() => navigate(`/trip/${dest.id}`)}>
              <div className="agency-card-img-wrapper">
                <img src={dest.image} alt={dest.title} />
                <div className="agency-card-tag">{dest.title} <span className="sub-tag">{dest.tag}</span></div>
              </div>
              <div className="agency-card-content">
                <h3>{dest.title}</h3>
                <p>Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy.</p>
                <div className="agency-card-footer">
                  <div className="stars">⭐⭐⭐⭐⭐ <span className="reviews-count">({dest.reviews})</span></div>
                  <button className="btn-turquoise">SEE ALL</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Home;