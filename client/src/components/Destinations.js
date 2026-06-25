import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Destinations.css';

// Liste complète des 24 destinations tunisiennes par région
const destinationsData = [
  // ===== NORD =====
  { id: 1, name: 'Tunis', region: 'Nord', image: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', price: '320€', tag: 'Capital Tour' },
  { id: 2, name: 'Carthage', region: 'Nord', image: 'https://images.unsplash.com/photo-1567690187548-f07b1d7bf5a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', price: '420€', tag: 'History Tour' },
  { id: 3, name: 'Sidi Bou Saïd', region: 'Nord', image: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', price: '350€', tag: 'Best Seller' },
  { id: 4, name: 'Bizerte', region: 'Nord', image: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', price: '310€', tag: 'Old Port' },
  { id: 5, name: 'Tabarka', region: 'Nord', image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', price: '390€', tag: 'Coral Coast' },
  { id: 6, name: 'Aïn Draham', region: 'Nord', image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', price: '280€', tag: 'Nature Escape' },

  // ===== CENTRE-EST =====
  { id: 7, name: 'Hammamet', region: 'Centre-Est', image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', price: '390€', tag: 'Best Beach' },
  { id: 8, name: 'Sousse', region: 'Centre-Est', image: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', price: '360€', tag: 'Medina Tour' },
  { id: 9, name: 'Monastir', region: 'Centre-Est', image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', price: '340€', tag: 'Ribât Tour' },
  { id: 10, name: 'Mahdia', region: 'Centre-Est', image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', price: '340€', tag: 'Quiet Coast' },
  { id: 11, name: 'El Jem', region: 'Centre-Est', image: 'https://images.unsplash.com/photo-1567690187548-f07b1d7bf5a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', price: '380€', tag: 'Colosseum' },
  { id: 12, name: 'Kairouan', region: 'Centre-Est', image: 'https://images.unsplash.com/photo-1567690187548-f07b1d7bf5a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', price: '370€', tag: 'Holy City' },

  // ===== SUD =====
  { id: 13, name: 'Djerba', region: 'Sud', image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', price: '550€', tag: 'Dream Island' },
  { id: 14, name: 'Tozeur', region: 'Sud', image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', price: '480€', tag: 'Oasis Tour' },
  { id: 15, name: 'Douz', region: 'Sud', image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', price: '430€', tag: 'Desert Gate' },
  { id: 16, name: 'Gabès', region: 'Sud', image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', price: '370€', tag: 'Maritime Oasis' },
  { id: 17, name: 'Médenine', region: 'Sud', image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', price: '330€', tag: 'Ksour Visit' },
  { id: 18, name: 'Tataouine', region: 'Sud', image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', price: '350€', tag: 'Star Wars' },

  // ===== CENTRE-OUEST =====
  { id: 19, name: 'Le Kef', region: 'Centre-Ouest', image: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', price: '290€', tag: 'High Citadel' },
  { id: 20, name: 'Sbeitla', region: 'Centre-Ouest', image: 'https://images.unsplash.com/photo-1567690187548-f07b1d7bf5a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', price: '310€', tag: 'Roman Ruins' },
  { id: 21, name: 'Thala', region: 'Centre-Ouest', image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', price: '260€', tag: 'Forest Trail' },
  { id: 22, name: 'Kasserine', region: 'Centre-Ouest', image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', price: '270€', tag: 'Chambi Mount' },

  // ===== NORD-OUEST =====
  { id: 23, name: 'Béja', region: 'Nord-Ouest', image: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', price: '280€', tag: 'Green Valleys' },
  { id: 24, name: 'Jendouba', region: 'Nord-Ouest', image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', price: '290€', tag: 'Bulla Regia' },
];

const Destinations = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRegion, setFilterRegion] = useState('all');

  const regions = ['all', ...new Set(destinationsData.map(d => d.region))];

  const filteredDestinations = destinationsData.filter(dest => {
    const matchName = dest.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchRegion = filterRegion === 'all' || dest.region === filterRegion;
    return matchName && matchRegion;
  });

  const destinationsByRegion = filteredDestinations.reduce((acc, dest) => {
    if (!acc[dest.region]) acc[dest.region] = [];
    acc[dest.region].push(dest);
    return acc;
  }, {});

  return (
    <div className="destinations-page-clean">
      
      {/* ===== HEADER AVEC EFFET MAQUETTE LUMINEUX ===== */}
      <div className="destinations-hero-header">
        <div className="destinations-light-overlay"></div>
        <div className="container header-content-box">
          <span className="agency-badge">TRAVEL AGENCY</span>
          <h1>Welcome To Our</h1>
          <h2 className="main-agency-title">Destinations</h2>
          <p>
            Explorez les 24 régions de la Tunisie à travers nos circuits exclusifs. 
            Trouvez l'inspiration idéale pour vos prochaines vacances.
          </p>
        </div>
      </div>

      {/* ===== ZONE DE RECHERCHE FILTRÉE (Style épuré sous le hero) ===== */}
      <div className="filters-container-box">
        <div className="container filters-flex-wrapper">
          <div className="search-input-wrapper">
            <input
              type="text"
              placeholder="Rechercher une destination tunisienne..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <span className="search-icon-inside">🔍</span>
          </div>
          
          <div className="select-dropdown-wrapper">
            <select value={filterRegion} onChange={(e) => setFilterRegion(e.target.value)}>
              {regions.map(region => (
                <option key={region} value={region}>
                  {region === 'all' ? 'Toutes les régions' : `Région : ${region}`}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* COMPTEUR DE RÉSULTATS */}
      <div className="container total-results-badge">
        <p><strong>{filteredDestinations.length}</strong> destination{filteredDestinations.length > 1 ? 's trouvées' : ' trouvée'}</p>
      </div>

      {/* ===== GRILLE DES DESTINATIONS COMPORTEMENT MAQUETTE ===== */}
      <main className="container main-grid-content">
        {Object.keys(destinationsByRegion).length === 0 ? (
          <div className="empty-results-box">
            <h3>Aucune région ne correspond à vos critères</h3>
            <p>Veuillez modifier vos filtres ou réinitialiser la recherche.</p>
          </div>
        ) : (
          Object.keys(destinationsByRegion).map((region) => (
            <div key={region} className="regional-block">
              <div className="regional-header">
                <h2 className="regional-title-label">Tunisie {region}</h2>
                <div className="title-accent-line"></div>
              </div>

              <div className="agency-cards-layout-grid">
                {destinationsByRegion[region].map((dest) => (
                  <div key={dest.id} className="clean-agency-card" onClick={() => navigate(`/trip/${dest.id}`)}>
                    <div className="card-media-box">
                      <img src={dest.image} alt={dest.name} className="card-main-thumbnail" />
                      <div className="card-gradient-tag">
                        <span className="destination-name-txt">{dest.name}</span>
                        <span className="destination-badge-tag">{dest.tag}</span>
                      </div>
                    </div>
                    
                    <div className="card-description-box">
                      <h3>Circuits & Séjours {dest.name}</h3>
                      <p>Vivez une immersion unique. Découvrez la gastronomie locale, l'artisanat et les monuments historiques.</p>
                      
                      <div className="card-action-footer">
                        <div className="rating-stars-box">
                          ⭐⭐⭐⭐⭐ <span className="price-tag-value">{dest.price}</span>
                        </div>
                        <button className="card-turquoise-btn">SEE ALL</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </main>
    </div>
  );
};

export default Destinations;