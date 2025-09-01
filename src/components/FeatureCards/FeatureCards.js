import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './FeatureCards.css';

gsap.registerPlugin(ScrollTrigger);

const FeatureCards = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const cardsRef = useRef([]);

  const features = [
    {
      id: 1,
      title: "Inventory & Supplier Management",
      description: "Track stock levels, manage suppliers, and automate reordering to keep your kitchen running smoothly.",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&h=300&fit=crop",
      alt: "Inventory Management"
    },
    {
      id: 2,
      title: "Recipe & Menu Management",
      description: "Easily create, cost, and scale recipes. Instantly update menus across all platforms to ensure consistency and profitability.",
      image: "https://tse4.mm.bing.net/th/id/OIP.xyQK7IMWtmguXF6OLiVWpwHaEI?rs=1&pid=ImgDetMain&o=7&rm=3",
      alt: "Recipe Management"
    },
    {
      id: 3,
      title: "Staff & Outlet Management",
      description: "Manage schedules, track performance, and coordinate across multiple locations with ease.",
      image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&h=300&fit=crop",
      alt: "Staff Management"
    }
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

    // Feature cards stagger animation
    gsap.to(cardsRef.current, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 1,
      stagger: 0.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.features-grid',
        start: 'top 85%',
        toggleActions: 'play none none reverse'
      }
    });
  }, []);

  const addToRefs = (el, index) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current[index] = el;
    }
  };

  const handleCardClick = (featureTitle) => {
    alert(`${featureTitle} clicked! Connect your backend here.`);
  };

  return (
    <section className="features-section" ref={sectionRef}>
      <div className="features-content">
        <div className="container">
          <h2 className="features-title" ref={titleRef}>
            Built for Modern Operations
          </h2>
          <p className="features-subtitle" ref={subtitleRef}>
            Our platform is engineered to tackle your biggest challenges, from data complexity 
            to operational efficiency, enabling you to focus on what matters most.
          </p>
          
          <div className="features-grid">
            {features.map((feature, index) => (
              <div 
                key={feature.id}
                className="feature-card" 
                ref={(el) => addToRefs(el, index)}
                onClick={() => handleCardClick(feature.title)}
              >
                <div className="feature-image">
                  <img src={feature.image} alt={feature.alt} />
                </div>
                <div className="feature-content">
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureCards;
