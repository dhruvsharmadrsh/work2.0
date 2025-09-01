import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ServicesSection.css';

gsap.registerPlugin(ScrollTrigger);

const ServicesSection = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const cardRef = useRef(null);
  const imageRef = useRef(null);

  useGSAP(() => {
    // Set initial states
    gsap.set(titleRef.current, { opacity: 0, y: 30 });
    gsap.set(cardRef.current, { opacity: 0, y: 100 });
    gsap.set(imageRef.current, { opacity: 0, scale: 0.9, rotation: -3 });

    // Title animation
    gsap.to(titleRef.current, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: titleRef.current,
        start: 'top 85%',
        toggleActions: 'play none none reverse'
      }
    });

    // Service card animation
    gsap.to(cardRef.current, {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: cardRef.current,
        start: 'top 85%',
        toggleActions: 'play none none reverse'
      }
    });

    // Card image reveal with bounce
    gsap.to(imageRef.current, {
      opacity: 1,
      scale: 1,
      rotation: 0,
      duration: 1.5,
      ease: 'back.out(1.7)',
      scrollTrigger: {
        trigger: imageRef.current,
        start: 'top 85%',
        toggleActions: 'play none none reverse'
      }
    });
  }, []);

  const handleLearnMore = () => {
    alert('Learn more about restaurants! Connect your backend here.');
  };

  return (
    <section className="services-section" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title" ref={titleRef}>Who we serve</h2>
        
        <div className="service-card" ref={cardRef}>
          <div className="card-content">
            <span className="card-icon">🏪</span>
            <h3>Restaurants</h3>
            <p>
              From fine dining to fast casual, our POS is built to handle complex orders, 
              manage tables, and keep your front and back of house perfectly in sync. 
              Streamline service and turn tables faster.
            </p>
            <button className="learn-more" onClick={handleLearnMore}>
              Learn more →
            </button>
          </div>
          <div className="card-image" ref={imageRef}>
            <img 
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop" 
              alt="Restaurant Interior"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
