import React from 'react';
import { NavLink } from 'react-router-dom';
import './NavigationBar.css';

const NavigationBar = () => {
  return (
    <nav className = "navbar">
      <div className="logo-container">
        <img src="/src/logo.png" alt="Logo" className="logo" />
      </div>
      <ul className="nav-links">
        <li><NavLink exact="true" to="/">Home</NavLink></li>
        <li><NavLink to="/symptom-checker">Symptom Checker</NavLink></li>
        <li><NavLink to="/facility-finder">Facility Finder</NavLink></li>
        <li><NavLink to="/about">About Me</NavLink></li>
        <li><NavLink to="/resources">Resources</NavLink></li>
      </ul>
    </nav>
  );
};

export default NavigationBar;
