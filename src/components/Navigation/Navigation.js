import React, { useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Navigation.css';

// Register GSAP plugin
gsap.registerPlugin(ScrollTrigger);

const Navigation = () => {
  const navRef = useRef(null);
  const brandRef = useRef(null);
  const linksRef = useRef([]);
  const ctaRef = useRef(null);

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

    // Initial load animations
    gsap.fromTo(brandRef.current, 
      { x: -50, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
    );

    gsap.fromTo(linksRef.current, 
      { y: -20, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.3
      }
    );

    gsap.fromTo(ctaRef.current,
      { scale: 0.8, opacity: 0 },
      { 
        scale: 1, 
        opacity: 1, 
        duration: 0.6,
        ease: 'back.out(1.7)',
        delay: 0.6
      }
    );
  }, []);

  // Simple scroll with click animation
  const scrollToSection = (className, element) => {
    // Add click animation
    gsap.to(element, {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      ease: 'power2.inOut'
    });

    // Scroll to section
    setTimeout(() => {
      const section = document.querySelector(className);
      if (section) {
        section.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
    }, 200);
  };

  const handleGetStarted = (e) => {
    // Button press animation
    gsap.to(ctaRef.current, {
      scale: 0.9,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      ease: 'power2.inOut'
    });

    setTimeout(() => {
      scrollToSection('.pricing-section', e.target);
    }, 200);
  };

  const addToLinksRef = (el) => {
    if (el && !linksRef.current.includes(el)) {
      linksRef.current.push(el);
    }
  };

  return (
    <nav className="navbar" ref={navRef}>
      <div className="nav-brand" ref={brandRef}>CULai</div>
      <div className="nav-menu">
        <a 
          href="#pricing" 
          ref={addToLinksRef}
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('.pricing-section', e.target);
          }}
        >
          Pricing
        </a>
        <a 
          href="#about" 
          ref={addToLinksRef}
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('.features-section', e.target);
          }}
        >
          About Us
        </a>
        <a 
          href="#learn" 
          ref={addToLinksRef}
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('.all-in-one-platform', e.target);
          }}
        >
          Learn
        </a>
        <button className="cta-button" ref={ctaRef} onClick={handleGetStarted}>
          Get Started
        </button>
      </div>
    </nav>
  );
};

export default Navigation;
