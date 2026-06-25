import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulation de connexion
    console.log('Connexion tentée avec:', { email });
    navigate('/');
  };

  return (
    <div className="login-page-clean">
      <div className="login-main-container">
        <div className="login-clean-card">
          {/* Badge de l'agence pour la cohérence visuelle */}
          <span className="login-agency-badge">🔐 ESPACE MEMBRE</span>
          
          <h2 className="login-card-title">Connexion</h2>
          <p className="login-card-subtitle">Connectez-vous pour accéder à vos réservations</p>
          
          <form onSubmit={handleSubmit} className="clean-login-form">
            <div className="login-input-group">
              <label>Email</label>
              <input
                type="email"
                placeholder="Entrez votre email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            
            <div className="login-input-group">
              <label>Mot de passe</label>
              <input
                type="password"
                placeholder="Entrez votre mot de passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            
            <button type="submit" className="login-submit-coral-btn">
              SE CONNECTER
            </button>
          </form>
          
          <p className="clean-register-link">
            Pas encore de compte ? <Link to="/register" className="register-cyan-link">Inscrivez-vous</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;