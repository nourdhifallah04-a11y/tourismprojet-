import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        {/* Logo Style Maquette */}
        <div className="logo">
          <Link to="/" onClick={() => setIsOpen(false)}>
            Discover<span className="logo-accent">Tunisia</span>
          </Link>
        </div>

        {/* Hamburger pour mobile */}
        <div className={`hamburger ${isOpen ? 'toggle' : ''}`} onClick={() => setIsOpen(!isOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Menu de Navigation */}
        <div className={`nav-container ${isOpen ? 'active' : ''}`}>
          <ul className="nav-links">
            <li>
              <NavLink to="/" end onClick={() => setIsOpen(false)}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/destinations" onClick={() => setIsOpen(false)}>
                Destination
              </NavLink>
            </li>
            <li>
              <NavLink to="/hotels" onClick={() => setIsOpen(false)}>
                Hotel
              </NavLink>
            </li>
            <li>
              <NavLink to="/tours" onClick={() => setIsOpen(false)}>
                Tours
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" onClick={() => setIsOpen(false)}>
                Contacts
              </NavLink>
            </li>
          </ul>

          {/* Boutons d'authentification intégrés au design épuré */}
          <div className="auth-buttons">
            <Link to="/login" className="login-btn" onClick={() => setIsOpen(false)}>
              Login
            </Link>
            <Link to="/register" className="signup-btn" onClick={() => setIsOpen(false)}>
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;