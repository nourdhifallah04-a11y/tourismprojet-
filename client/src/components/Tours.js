import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Tours.css';

// Liste complète des circuits en Tunisie
const toursData = [
  // ===== CIRCUITS CLASSIQUES =====
  {
    id: 1,
    name: 'Les Incontournables du Nord',
    duration: '7 jours / 6 nuits',
    itinerary: 'Tunis, Carthage, Sidi Bou Saïd, Dougga, Kairouan, Sbeitla, El Jem, Sousse, Hammamet',
    description: 'Un voyage complet à travers les trésors historiques du nord de la Tunisie. Explorez les ruines romaines, les médinas classées à l\'UNESCO et les villes côtières.',
    type: 'Culturel',
    tags: ['Culture', 'Histoire', 'Patrimoine'],
    price: '1 590 €',
    image: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
    region: 'Nord'
  },
  {
    id: 2,
    name: 'Tunisie Éternelle',
    duration: '10 jours / 9 nuits',
    itinerary: 'Tunis, Bizerte, Dougga, Carthage, Kairouan, Sidi Bou Saïd, El Jem, Sousse, Nabeul',
    description: 'Un circuit complet à la découverte des joyaux archéologiques et des sites emblématiques du nord de la Tunisie.',
    type: 'Culturel',
    tags: ['Culture', 'Histoire', 'Balnéaire'],
    price: '2 690 €',
    image: 'https://images.unsplash.com/photo-1567690187548-f07b1d7bf5a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
    region: 'Nord'
  },
  {
    id: 3,
    name: 'Richesses du Nord',
    duration: '8 jours / 7 nuits',
    itinerary: 'Tunis, Dougga, Kairouan, Sbeitla, Sousse',
    description: 'Un circuit culturel approfondi, idéal pour les passionnés d\'histoire et d\'architecture.',
    type: 'Culturel',
    tags: ['Culture', 'Histoire', 'Architecture'],
    price: '2 145 €',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
    region: 'Nord'
  },

  // ===== CIRCUITS AVENTURE & DÉSERT =====
  {
    id: 4,
    name: 'Aventure et Culture du Nord au Sud',
    duration: '7 jours / 6 nuits',
    itinerary: 'Tunis, Hammamet, Kairouan, Tozeur, Douz, Matmata, El Jem, Sousse, Sidi Bou Saïd, Carthage',
    description: 'Un voyage idéal pour les aventuriers combinant patrimoine et désert. Découvrez les oasis de Tozeur, les paysages lunaires de Matmata et les dunes de Douz.',
    type: 'Aventure',
    tags: ['Aventure', 'Désert', 'Culture'],
    price: '1 265 €',
    image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
    region: 'Sud'
  },
  {
    id: 5,
    name: 'Grand Tour du Sud Tunisien',
    duration: '9 jours / 8 nuits',
    itinerary: 'Tunis, Dougga, Kairouan, Tozeur, Matmata, Tataouine, Sfax, Mahdia, Sousse',
    description: 'Plongez au cœur du Sahara et des villages berbères. Visitez les ksours de Tataouine, les greniers fortifiés de Matmata, et les oasis du désert.',
    type: 'Aventure',
    tags: ['Aventure', 'Désert', 'Berbère'],
    price: '2 710 €',
    image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
    region: 'Sud'
  },
  {
    id: 6,
    name: 'Désert, Culture et Aventure',
    duration: '8 jours / 7 nuits',
    itinerary: 'Tunis, Kairouan, Tozeur, Douz, Tamazret, El Jem',
    description: 'Un circuit centré sur la découverte des oasis, des villages berbères du désert et des sites archéologiques majeurs.',
    type: 'Aventure',
    tags: ['Aventure', 'Désert', 'Oasis'],
    price: '845 €',
    image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
    region: 'Sud'
  },

  // ===== CIRCUITS SPÉCIAUX =====
  {
    id: 7,
    name: 'Sahara et Oasis',
    duration: '5 jours / 4 nuits',
    itinerary: 'Tozeur, Nefta, Douz, Kébili',
    description: 'Partez à la découverte des plus belles oasis du Sahara tunisien. Nuit sous les étoiles et randonnée à dos de dromadaire.',
    type: 'Spécial',
    tags: ['Désert', 'Oasis', 'Étoiles'],
    price: '980 €',
    image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
    region: 'Sud'
  },
  {
    id: 8,
    name: 'Circuit Méditerranéen',
    duration: '6 jours / 5 nuits',
    itinerary: 'Hammamet, Sousse, Monastir, Mahdia, Djerba',
    description: 'Un circuit balnéaire le long de la côte tunisienne. Profitez des plages de sable fin, des stations balnéaires et de la douceur de vivre méditerranéenne.',
    type: 'Spécial',
    tags: ['Balnéaire', 'Plage', 'Méditerranée'],
    price: '1 450 €',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
    region: 'Centre-Est'
  },
  {
    id: 9,
    name: 'Circuit des Sites UNESCO',
    duration: '6 jours / 5 nuits',
    itinerary: 'Tunis, Carthage, Kairouan, El Jem, Dougga, Sousse',
    description: 'Un voyage à travers les 8 sites UNESCO de Tunisie. Explorez les trésors historiques et architecturaux classés au patrimoine mondial.',
    type: 'Spécial',
    tags: ['UNESCO', 'Patrimoine', 'Histoire'],
    price: '1 850 €',
    image: 'https://images.unsplash.com/photo-1567690187548-f07b1d7bf5a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
    region: 'Nord'
  },

  // ===== EXCURSIONS À LA JOURNÉE =====
  {
    id: 10,
    name: 'Découverte de Tunis, Carthage & Sidi Bou Saïd',
    duration: '1 journée (6-7h)',
    itinerary: 'Médina de Tunis, Ruines de Carthage, Sidi Bou Saïd',
    description: 'Explorez les incontournables de la région de Tunis en une journée. Visitez la médina classée UNESCO, les ruines de Carthage et le charmant village de Sidi Bou Saïd.',
    type: 'Excursion',
    tags: ['Journée', 'Culture', 'Ville'],
    price: '95 €',
    image: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
    region: 'Nord'
  },
  {
    id: 11,
    name: 'Excursion dans le Désert',
    duration: '1 journée',
    itinerary: 'Tozeur, Chott El Jerid, Douz',
    description: 'Une excursion d\'une journée pour découvrir les merveilles du désert tunisien. Lac salé, oasis et dunes de sable.',
    type: 'Excursion',
    tags: ['Journée', 'Désert', 'Aventure'],
    price: '120 €',
    image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
    region: 'Sud'
  },
  {
    id: 12,
    name: 'Excursion à Djerba',
    duration: '1 journée',
    itinerary: 'Djerba, Houmt Souk, Guellala',
    description: 'Découverte de l\'île de Djerba, entre tradition et plages paradisiaques. Visite du marché de Houmt Souk et des ateliers de poterie.',
    type: 'Excursion',
    tags: ['Journée', 'Île', 'Plage'],
    price: '110 €',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
    region: 'Sud'
  },
];

const Tours = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterRegion, setFilterRegion] = useState('all');

  const types = ['all', ...new Set(toursData.map(t => t.type))];
  const regions = ['all', ...new Set(toursData.map(t => t.region))];

  const filteredTours = toursData.filter(tour => {
    const matchName = tour.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                      tour.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                      tour.itinerary.toLowerCase().includes(searchTerm.toLowerCase());
    const matchType = filterType === 'all' || tour.type === filterType;
    const matchRegion = filterRegion === 'all' || tour.region === filterRegion;
    return matchName && matchType && matchRegion;
  });

  return (
    <div className="tours-page-clean">
      {/* ===== EN-TÊTE COMPOSANT LUMINEUX ===== */}
      <div className="tours-hero-header">
        <div className="tours-light-overlay"></div>
        <div className="container header-content-box">
          <span className="agency-badge">DISCOVER TUNISIA</span>
          <h1>Explore Our</h1>
          <h2 className="main-agency-title">Tours</h2>
          <p>
            Découvrez la Tunisie à travers nos circuits soigneusement élaborés. 
            Du nord au sud, des ruines antiques aux oasis du désert, trouvez le voyage qui vous correspond.
          </p>
        </div>
      </div>

      {/* ===== RECHERCHE ET FILTRES ===== */}
      <div className="filters-container-box">
        <div className="container filters-flex-wrapper">
          <div className="search-input-wrapper">
            <input
              type="text"
              placeholder="Rechercher un circuit, une ville, une étape..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <span className="search-icon-inside">🔍</span>
          </div>
          
          <div className="select-dropdown-wrapper">
            <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
              {types.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'Tous les types' : `Type : ${type}`}
                </option>
              ))}
            </select>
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
        <p><strong>{filteredTours.length}</strong> circuit{filteredTours.length > 1 ? 's trouvés' : ' trouvé'}</p>
      </div>

      {/* ===== GRILLE MAQUETTE CIRCUITS ===== */}
      <main className="container main-grid-content">
        {filteredTours.length === 0 ? (
          <div className="empty-results-box">
            <h3>Aucun circuit trouvé</h3>
            <p>Essayez d'ajuster vos critères de recherche ou de changer de région.</p>
          </div>
        ) : (
          <div className="agency-cards-layout-grid">
            {filteredTours.map((tour) => (
              <div 
                key={tour.id} 
                className="clean-agency-card" 
                onClick={() => navigate(`/tour/${tour.id}`)}
              >
                <div className="card-media-box">
                  <img src={tour.image} alt={tour.name} className="card-main-thumbnail" />
                  <div className="card-gradient-tag">
                    <span className="destination-name-txt">{tour.type}</span>
                    <span className="destination-badge-tag">{tour.price}</span>
                  </div>
                  <span className="duration-floating-badge">⏱️ {tour.duration}</span>
                </div>
                
                <div className="card-description-box">
                  <h3 className="tour-title-name">{tour.name}</h3>
                  <p className="tour-itinerary-text">📍 <strong>Itinéraire :</strong> {tour.itinerary}</p>
                  <p className="tour-short-desc">{tour.description}</p>
                  
                  {/* Tags thématiques */}
                  <div className="tour-tags-list">
                    {tour.tags.map((tag, i) => (
                      <span key={i} className="tag-clean-label">{tag}</span>
                    ))}
                  </div>

                  <div className="card-action-footer">
                    <span className="region-indicator-text">Région : <strong>{tour.region}</strong></span>
                    <button className="card-coral-btn">DETAILS</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Tours;