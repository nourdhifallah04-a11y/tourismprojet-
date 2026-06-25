import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Formulaire soumis:', { ...formData, rating });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleRatingClick = (value) => {
    setRating(value);
  };

  const handleRatingHover = (value) => {
    setHoverRating(value);
  };

  const handleRatingLeave = () => {
    setHoverRating(0);
  };

  return (
    <div className="contact-page-clean">
      {/* ===== EN-TÊTE HERO DESIGN LUMINEUX ===== */}
      <div className="contact-hero-header">
        <div className="contact-light-overlay"></div>
        <div className="container header-content-box">
          <span className="agency-badge">📬 GET IN TOUCH</span>
          <h1>Contactez</h1>
          <h2 className="main-agency-title">Nous</h2>
          <p>
            Nous sommes là pour vous aider à planifier votre voyage en Tunisie. 
            N'hésitez pas à nous contacter pour toute question ou demande d'information.
          </p>
        </div>
      </div>

      <div className="container contact-main-wrapper">
        <div className="contact-layout-grid">
          {/* ===== FORMULAIRE DE CONTACT ERGONOMIQUE ===== */}
          <div className="contact-form-section">
            <h2 className="form-block-title">Envoyez-nous un message</h2>
            
            {submitted ? (
              <div className="success-message-box">
                <span className="success-icon">✅</span>
                <p>Votre message a été envoyé avec succès !<br />Nous vous répondrons dans les plus brefs délais.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="clean-agency-form">
                <div className="form-input-group">
                  <input
                    type="text"
                    name="name"
                    placeholder="Votre nom"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-input-group">
                  <input
                    type="email"
                    name="email"
                    placeholder="Votre email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-input-group">
                  <input
                    type="text"
                    name="subject"
                    placeholder="Sujet"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-input-group">
                  <textarea
                    name="message"
                    placeholder="Votre message..."
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    required
                  />
                </div>

                {/* Section évaluation intégrée proprement */}
                <div className="form-rating-block">
                  <label className="rating-label-title">Votre évaluation</label>
                  <div className="stars-flex-container">
                    <div className="stars-interactive-row">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span
                          key={star}
                          className={`star-item ${star <= (hoverRating || rating) ? 'active' : ''}`}
                          onClick={() => handleRatingClick(star)}
                          onMouseEnter={() => handleRatingHover(star)}
                          onMouseLeave={handleRatingLeave}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <span className="rating-status-text">
                      {rating > 0 ? `${rating} / 5` : 'Cliquez pour évaluer'}
                    </span>
                  </div>
                </div>

                <button type="submit" className="form-submit-coral-btn">
                  ENVOYER LE MESSAGE
                </button>
              </form>
            )}
          </div>

          {/* ===== BLOCS D'INFORMATIONS LATÉRAUX ===== */}
          <div className="contact-sidebar-info">
            <div className="info-card-clean">
              <div className="info-icon-badge">📍</div>
              <div className="info-card-content">
                <h3>Adresse</h3>
                <p>Avenue Habib-Bourguiba<br />8000, Tunisie</p>
              </div>
            </div>

            <div className="info-card-clean">
              <div className="info-icon-badge">📞</div>
              <div className="info-card-content">
                <h3>Téléphone</h3>
                <p>+216 71 123 456</p>
              </div>
            </div>

            <div className="info-card-clean">
              <div className="info-icon-badge">📧</div>
              <div className="info-card-content">
                <h3>Email</h3>
                <p>info@tunisiaexplorers.tn</p>
              </div>
            </div>

            <div className="info-card-clean">
              <div className="info-icon-badge">🕐</div>
              <div className="info-card-content">
                <h3>Horaires</h3>
                <p>
                  Lundi - Vendredi : 9h - 18h<br />
                  Samedi : 9h - 13h
                </p>
              </div>
            </div>

            {/* Réseaux Sociaux Épurés */}
            <div className="info-card-clean social-wrapper-card">
              <div className="info-card-content full-width">
                <h3>Suivez-nous</h3>
                <div className="social-links-flex">
                  <a href="#" className="social-clean-link">Facebook</a>
                  <a href="#" className="social-clean-link">Instagram</a>
                  <a href="#" className="social-clean-link">Twitter</a>
                  <a href="#" className="social-clean-link">YouTube</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== SECTION MAP INTEGRATION ===== */}
      <section className="clean-map-section">
        <div className="container">
          <h2 className="map-section-title">Retrouvez-nous</h2>
          <div className="map-embed-placeholder">
            <div className="map-inner-content">
              <div className="map-central-icon">🗺️</div>
              <p className="map-location-text">Avenue Habib-Bourguiba, 8000 Tunis</p>
              <span className="map-sub-note">(Carte interactive à intégrer)</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;