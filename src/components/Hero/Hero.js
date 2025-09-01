import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import './Hero.css';

const Hero = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const accentRef = useRef(null);
  const descRef = useRef(null);
  const ctaRef = useRef(null);

  useGSAP(() => {
    // Set initial states for all elements
    gsap.set([titleRef.current, subtitleRef.current, accentRef.current, descRef.current, ctaRef.current], {
      opacity: 0,
      y: 50
    });

    // Create hero animation timeline
    const tl = gsap.timeline({ delay: 0.8 });
    
    tl.to(titleRef.current, {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: 'power3.out'
    })
    .to(subtitleRef.current, {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: 'power3.out'
    }, '-=0.8')
    .to(accentRef.current, {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: 'power3.out'
    }, '-=0.8')
    .to(descRef.current, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power3.out'
    }, '-=0.4')
    .to(ctaRef.current, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'back.out(1.7)'
    }, '-=0.4');
  }, []);

  const handleGetStarted = () => {
    alert('Get Started! Connect your backend here.');
  };

  return (
    <section className="hero-section" ref={heroRef}>
      <div className="hero-content">
        <h1 className="hero-title" ref={titleRef}>
          Smarter Restaurant &
        </h1>
        <h1 className="hero-subtitle" ref={subtitleRef}>
          Inventory Management
        </h1>
        <h2 className="hero-accent" ref={accentRef}>
          with POS included.
        </h2>
        <p className="hero-description" ref={descRef}>
          Stay on top of sales and stock with ease. A complete POS solution to simplify 
          restaurant and inventory management.
        </p>
        <button className="hero-cta" ref={ctaRef} onClick={handleGetStarted}>
          Get Started
        </button>
      </div>
    </section>
  );
};

export default Hero;
