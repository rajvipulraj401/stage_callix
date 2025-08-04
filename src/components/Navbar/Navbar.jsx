import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Left Section - Logo */}
        <div className="navbar-logo">
          <div className="logo-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" fill="#2563eb"/>
            </svg>
          </div>
          <div className="logo-text">
            <h1 className="logo-title">callix</h1>
            <p className="logo-subtitle">DIGITAL AGENCY</p>
          </div>
        </div>
        

        {/* Middle Section - Navigation Links */}
        <div className="navbar-nav">
          <a href="#" className="nav-link active">Home</a>
          <a href="#" className="nav-link">Call Centers</a>
          <a href="#" className="nav-link">VICIdial Hosting</a>
          <a href="#" className="nav-link">RVM Drops</a>
          <a href="#" className="nav-link">VICIdial Solutions</a>
          <a href="#" className="nav-link">Blog</a>
          <a href="#" className="nav-link">Contact</a>
        </div>

        {/* Right Section - Action Button and Icons */}
        <div className="navbar-actions">
          <button className="plan-button">
            <span>Plan With Us</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z" fill="white"/>
            </svg>
          </button>
          
          <button className="icon-button">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" fill="#374151"/>
            </svg>
          </button>
          
          <button className="icon-button">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" fill="#374151"/>
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;


