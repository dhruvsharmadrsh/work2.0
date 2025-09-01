import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './LiveSection.css';

gsap.registerPlugin(ScrollTrigger);

const LiveSection = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const cardsRef = useRef([]);

  const cardsData = [
    {
      id: 1,
      title: 'Inventory & Supplier Management',
      shortDescription: 'Stock Management',
      fullDescription: 'Gain complete control with real-time stock tracking, automated purchase orders, and seamless supplier communication.',
      imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      title: 'Recipe & Menu Management', 
      shortDescription: 'Menu Control',
      fullDescription: 'Easily create, cost, and scale recipes. Instantly update menus across all platforms to ensure consistency and profitability.',
      imageUrl: 'https://i.pinimg.com/originals/bf/1d/99/bf1d99e97643dae0e3c57c71e993ffe6.jpg'
    },
    {
      id: 3,
      title: 'Staff & Outlet Management',
      shortDescription: 'Team Management',
      fullDescription: 'Manage schedules, track performance, and coordinate across multiple locations with ease.',
      imageUrl: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&h=300&fit=crop'
    },
    {
      id: 4,
      title: 'AI Insights & Forecasting',
      shortDescription: 'Smart Analytics',
      fullDescription: 'Leverage AI-driven insights for smarter decisions and predictive forecasting to optimize operations.',
      imageUrl: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=400&h=300&fit=crop'
    },
    {
      id: 5,
      title: 'Integrated POS (for seamless sales & operations)',
      shortDescription: 'POS System',
      fullDescription: 'A unified point of sale system to streamline your sales process and inventory tracking.',
      imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop'
    },
    {
      id: 5,
      title: 'Integrated POS (for seamless sales & operations)',
      shortDescription: 'POS System',
      fullDescription: 'A unified point of sale system to streamline your sales process and inventory tracking.',
      imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop'
    },
  ];

  useGSAP(() => {
    // Set initial states
    gsap.set([titleRef.current, subtitleRef.current], { opacity: 0, y: 50 });
    gsap.set(cardsRef.current, { opacity: 0, y: 100, scale: 0.9 });

    // Title and subtitle animations
    gsap.to([titleRef.current, subtitleRef.current], {
      opacity: 1,
      y: 0,
      duration: 1,
      stagger: 0.3,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 85%',
        toggleActions: 'play none none reverse'
      }
    });

    // Cards stagger animation
    gsap.to(cardsRef.current, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.live-card-grid',
        start: 'top 85%',
        toggleActions: 'play none none reverse'
      }
    });
  }, []);

  const addToCardsRef = (el, index) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current[index] = el;
    }
  };

  const handleCardClick = (cardTitle) => {
    alert(`${cardTitle} clicked! Connect your backend here.`);
  };

  return (
    <section className="live-section" ref={sectionRef}>
      <div className="live-container">
        <h2 className="live-title" ref={titleRef}>
          Built for Modern Operations
        </h2>
        <p className="live-subtitle" ref={subtitleRef}>
          Our platform is engineered to tackle your biggest challenges, from data complexity 
          to operational efficiency, enabling you to focus on what matters most.
        </p>
        
        <div className="live-card-grid">
          {cardsData.map((card, index) => (
            <div 
              key={card.id}
              className="live-card" 
              ref={(el) => addToCardsRef(el, index)}
              onClick={() => handleCardClick(card.title)}
              style={{ backgroundImage: `url(${card.imageUrl})` }}
            >
              <div className="live-card-overlay"></div>
              
              {/* Default Content (Always Visible) */}
              <div className="live-card-content">
                <h3>{card.title}</h3>
              </div>

              {/* Hover Content (Shows on Hover) */}
              <div className="live-card-hover-content">
                <div className="hover-text">
                  <h3>{card.title}</h3>
                  <p>{card.fullDescription}</p>
                  <span className="learn-more-btn">Learn More →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LiveSection;
 