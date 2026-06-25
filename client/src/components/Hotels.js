import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Hotels.css';

// Liste complète des 24 hôtels par destination
const hotelsData = [
  // ===== NORD =====
  { id: 1, name: 'Hotel Tunis Palace', destination: 'Tunis', region: 'Nord', rating: 5, price: '120 €', image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0f/e9/59/c2/hotel-itropika-beach.jpg?w=1800&h=-1&s=1', description: 'Itropika Beach', amenities: ['Piscine', 'Spa', 'Restaurant', 'Wi-Fi'] },
  { id: 2, name: 'Carthage Resort', destination: 'Carthage', region: 'Nord', rating: 5, price: '180 €', image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/07/b6/80/0f/the-knowledge-palais.jpg?w=1800&h=1000&s=1', description: 'Palais Bayram', amenities: ['Piscine', 'Spa', 'Restaurant', 'Plage privée'] },
  { id: 3, name: 'Sidi Bou Saïd Hotel', destination: 'Sidi Bou Saïd', region: 'Nord', rating: 5, price: '150 €', image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', description: 'Hôtel pittoresque aux portes du village bleu et blanc', amenities: ['Terrasse', 'Restaurant', 'Wi-Fi', 'Vue mer'] },
  { id: 4, name: 'Bizerte Beach Hotel', destination: 'Bizerte', region: 'Nord', rating: 4, price: '110 €', image: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/221891150.jpg?k=0e718858294180b0be03891229f1c5c5f2262497d1452845479cc0235a5a888a&o=', description: 'Hôtel en bord de mer avec vue sur le port', amenities: ['Piscine', 'Plage', 'Restaurant', 'Wi-Fi'] },
  { id: 5, name: 'Tabarka Diving Hotel', destination: 'Tabarka', region: 'Nord', rating: 4, price: '130 €', image: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/637072509.jpg?k=71ff20e49ea86afd398a8ef6192196d0d6bb2cc9bdb30cf1e1849c9b6927b270&o=', description: 'Hôtel spécialisé dans la plongée sous-marine', amenities: ['Piscine', 'Club de plongée', 'Restaurant', 'Wi-Fi'] },
  { id: 6, name: 'Aïn Draham Mountain Lodge', destination: 'Aïn Draham', region: 'Nord', rating: 4, price: '100 €', image: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/704370417.jpg?k=915e244052ccda2f63e2359835f3a7f18b42129c3779c785364020375c9e9155&o=', description: 'Lodge de montagne au cœur de la forêt', amenities: ['Cheminée', 'Randonnée', 'Restaurant', 'Wi-Fi'] },

  // ===== CENTRE-EST =====
  { id: 7, name: 'Hammamet Palace', destination: 'Hammamet', region: 'Centre-Est', rating: 5, price: '200 €', image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', description: 'Palace 5 étoiles avec plage privée et spa', amenities: ['Piscine', 'Spa', 'Plage privée', 'Restaurant'] },
  { id: 8, name: 'Sousse Marina Hotel', destination: 'Sousse', region: 'Centre-Est', rating: 4, price: '140 €', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', description: 'Hôtel moderne en bord de marina', amenities: ['Piscine', 'Restaurant', 'Wi-Fi', 'Vue mer'] },
  { id: 9, name: 'Monastir Beach Resort', destination: 'Monastir', region: 'Centre-Est', rating: 4, price: '135 €', image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', description: 'Resort balnéaire avec vue sur le ribat', amenities: ['Piscine', 'Plage', 'Restaurant', 'Wi-Fi'] },
  { id: 10, name: 'Mahdia Coast Hotel', destination: 'Mahdia', region: 'Centre-Est', rating: 4, price: '115 €', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', description: 'Hôtel paisible en bord de mer', amenities: ['Piscine', 'Plage', 'Restaurant', 'Wi-Fi'] },
  { id: 11, name: 'El Jem Coliseum Hotel', destination: 'El Jem', region: 'Centre-Est', rating: 4, price: '125 €', image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', description: 'Hôtel avec vue sur l\'amphithéâtre romain', amenities: ['Piscine', 'Restaurant', 'Wi-Fi', 'Visites'] },
  { id: 12, name: 'Kairouan Holy City Hotel', destination: 'Kairouan', region: 'Centre-Est', rating: 4, price: '130 €', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', description: 'Hôtel proche de la Grande Mosquée', amenities: ['Restaurant', 'Wi-Fi', 'Visites', 'Terrasse'] },

  // ===== SUD =====
  { id: 13, name: 'Djerba Paradise Resort', destination: 'Djerba', region: 'Sud', rating: 5, price: '220 €', image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', description: 'Resort paradisiaque avec plage de sable fin', amenities: ['Piscine', 'Spa', 'Plage privée', 'Club enfant'] },
  { id: 14, name: 'Tozeur Oasis Hotel', destination: 'Tozeur', region: 'Sud', rating: 5, price: '160 €', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', description: 'Hôtel en plein cœur de l\'oasis', amenities: ['Piscine', 'Spa', 'Restaurant', 'Excursions'] },
  { id: 15, name: 'Douz Sahara Camp', destination: 'Douz', region: 'Sud', rating: 4, price: '140 €', image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', description: 'Campement de luxe aux portes du Sahara', amenities: ['Tentes luxe', 'Feux camp', 'Randonnées', 'Auberge'] },
  { id: 16, name: 'Gabès Oasis Hotel', destination: 'Gabès', region: 'Sud', rating: 4, price: '110 €', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', description: 'Hôtel proche des oasis côtières', amenities: ['Piscine', 'Restaurant', 'Wi-Fi', 'Visites'] },
  { id: 17, name: 'Médenine Berber Hotel', destination: 'Médenine', region: 'Sud', rating: 4, price: '105 €', image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', description: 'Hôtel à l\'architecture berbère traditionnelle', amenities: ['Restaurant', 'Wi-Fi', 'Visites', 'Terrasse'] },
  { id: 18, name: 'Tataouine Star Wars Hotel', destination: 'Tataouine', region: 'Sud', rating: 4, price: '120 €', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', description: 'Hôtel thématique inspiré de Star Wars', amenities: ['Piscine', 'Restaurant', 'Visites Ksours', 'Wi-Fi'] },

  // ===== CENTRE-OUEST =====
  { id: 19, name: 'Le Kef Heritage Hotel', destination: 'Le Kef', region: 'Centre-Ouest', rating: 4, price: '95 €', image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', description: 'Hôtel historique au cœur de la médina', amenities: ['Restaurant', 'Wi-Fi', 'Visites', 'Terrasse'] },
  { id: 20, name: 'Sbeitla Roman Hotel', destination: 'Sbeitla', region: 'Centre-Ouest', rating: 4, price: '100 €', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', description: 'Hôtel proche du site archéologique romain', amenities: ['Piscine', 'Restaurant', 'Wi-Fi', 'Archéologie'] },
  { id: 21, name: 'Thala Thermal Hotel', destination: 'Thala', region: 'Centre-Ouest', rating: 4, price: '110 €', image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', description: 'Hôtel thermal avec sources naturelles', amenities: ['Thermes', 'Spa', 'Restaurant', 'Soins'] },
  { id: 22, name: 'Kasserine Mountain Hotel', destination: 'Kasserine', region: 'Centre-Ouest', rating: 4, price: '90 €', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', description: 'Hôtel au pied du Djebel Chambi', amenities: ['Randonnée', 'Restaurant', 'Wi-Fi', 'Vue Montagne'] },

  // ===== NORD-OUEST =====
  { id: 23, name: 'Béja Country Hotel', destination: 'Béja', region: 'Nord-Ouest', rating: 4, price: '95 €', image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', description: 'Hôtel champêtre au cœur de la campagne', amenities: ['Piscine', 'Restaurant', 'Wi-Fi', 'Terroir'] },
  { id: 24, name: 'Jendouba Forest Lodge', destination: 'Jendouba', region: 'Nord-Ouest', rating: 4, price: '100 €', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80', description: 'Lodge en pleine forêt proche de Bulla Regia', amenities: ['Piscine', 'Randonnée', 'Restaurant', 'Vues nature'] },
];

const Hotels = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRegion, setFilterRegion] = useState('all');
  const [filterPrice, setFilterPrice] = useState('all');

  const regions = ['all', ...new Set(hotelsData.map(h => h.region))];

  const filteredHotels = hotelsData.filter(hotel => {
    const matchName = hotel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                      hotel.destination.toLowerCase().includes(searchTerm.toLowerCase());
    const matchRegion = filterRegion === 'all' || hotel.region === filterRegion;
    const priceValue = parseInt(hotel.price.replace(' €', ''));
    const matchPrice = filterPrice === 'all' || 
                      (filterPrice === 'budget' && priceValue < 120) ||
                      (filterPrice === 'mid' && priceValue >= 120 && priceValue <= 160) ||
                      (filterPrice === 'luxury' && priceValue > 160);
    return matchName && matchRegion && matchPrice;
  });

  const hotelsByRegion = filteredHotels.reduce((acc, hotel) => {
    if (!acc[hotel.region]) acc[hotel.region] = [];
    acc[hotel.region].push(hotel);
    return acc;
  }, {});

  const renderStars = (rating) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  return (
    <div className="hotels-page-clean">
      {/* ===== EN-TÊTE COMPOSANT LUMINEUX ===== */}
      <div className="hotels-hero-header">
        <div className="hotels-light-overlay"></div>
        <div className="container header-content-box">
          <span className="agency-badge">LUXURY STAYS</span>
          <h1>Welcome To Our</h1>
          <h2 className="main-agency-title">Hotels</h2>
          <p>
            Sélection exclusive d’établissements haut de gamme en Tunisie. 
            Vivez le confort absolu entre plages dorées et oasis de sérénité.
          </p>
        </div>
      </div>

      {/* ===== RECHERCHE ET BARRES DE FILTRES ===== */}
      <div className="filters-container-box">
        <div className="container filters-flex-wrapper">
          <div className="search-input-wrapper">
            <input
              type="text"
              placeholder="Rechercher un hôtel ou une ville..."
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

          <div className="select-dropdown-wrapper">
            <select value={filterPrice} onChange={(e) => setFilterPrice(e.target.value)}>
              <option value="all">Tous les prix</option>
              <option value="budget">Budget (&lt; 120 €)</option>
              <option value="mid">Modéré (120 € - 160 €)</option>
              <option value="luxury">Luxe (&gt; 160 €)</option>
            </select>
          </div>
        </div>
      </div>

      {/* RÉSULTAT DU COMPTEUR */}
      <div className="container total-results-badge">
        <p><strong>{filteredHotels.length}</strong> établissement{filteredHotels.length > 1 ? 's trouvés' : ' trouvé'}</p>
      </div>

      {/* ===== GRILLE MAQUETTE GÉRÉE PAR RÉGION ===== */}
      <main className="container main-grid-content">
        {Object.keys(hotelsByRegion).length === 0 ? (
          <div className="empty-results-box">
            <h3>Aucun hôtel ne correspond à vos filtres</h3>
            <p>Essayez d'ajuster votre recherche ou changez la tranche de budget.</p>
          </div>
        ) : (
          Object.keys(hotelsByRegion).map((region) => (
            <div key={region} className="regional-block">
              <div className="regional-header">
                <h2 className="regional-title-label">Hôtels - {region}</h2>
                <div className="title-accent-line"></div>
              </div>

              <div className="agency-cards-layout-grid">
                {hotelsByRegion[region].map((hotel) => (
                  <div key={hotel.id} className="clean-agency-card" onClick={() => navigate(`/hotel/${hotel.id}`)}>
                    <div className="card-media-box">
                      <img src={hotel.image} alt={hotel.name} className="card-main-thumbnail" />
                      <div className="card-gradient-tag">
                        <span className="destination-name-txt">{hotel.destination}</span>
                        <span className="destination-badge-tag">{hotel.price} / nuit</span>
                      </div>
                    </div>
                    
                    <div className="card-description-box">
                      <h3 className="hotel-title-name">{hotel.name}</h3>
                      <p className="hotel-short-desc">{hotel.description}</p>
                      
                      {/* Tags de commodités */}
                      <div className="hotel-amenities-list">
                        {hotel.amenities.map((amenity, i) => (
                          <span key={i} className="amenity-clean-tag">{amenity}</span>
                        ))}
                      </div>

                      <div className="card-action-footer">
                        <div className="rating-stars-box">
                          <span className="stars-gold">{renderStars(hotel.rating)}</span>
                        </div>
                        <button className="card-turquoise-btn">DETAILS</button>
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

export default Hotels;