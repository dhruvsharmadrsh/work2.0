import React, { useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Navigation.css';

// Register GSAP plugin
gsap.registerPlugin(ScrollTrigger);

const Navigation = () => {
  const navRef = useRef(null);

  useGSAP(() => {
    // Navbar scroll effect
    ScrollTrigger.create({
      start: 'top -80',
      end: 99999,
      toggleClass: {
        className: 'scrolled',
        targets: navRef.current
      }
    });
  }, []);

  const handleGetStarted = () => {
    alert('Get Started clicked! Connect your backend here.');
  };

  return (
    <nav className="navbar" ref={navRef}>
      <div className="nav-brand">CULai</div>
      <div className="nav-menu">
        <a href="#pricing">Pricing</a>
        <a href="#about">About Us</a>
        <a href="#learn">Learn</a>
        <button className="cta-button" onClick={handleGetStarted}>
          Get Started
        </button>
      </div>
    </nav>
  );
};

export default Navigation;
