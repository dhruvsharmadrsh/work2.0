import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ServicesSection.css';

gsap.registerPlugin(ScrollTrigger);

const ServicesSection = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const cardRefs = useRef([]);
  const imageRefs = useRef([]);

  const servicesData = [
    {
      id: 1,
      icon: '🏪',
      title: 'Restaurants',
      description: 'From fine dining to fast casual, our POS is built to handle complex orders, manage tables, and keep your front and back of house perfectly in sync. Streamline service and turn tables faster.',
      imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop',
      slideFrom: 'right'
    },
    {
      id: 2,
      icon: '☕',
      title: 'Cafés',
      description: 'Serve your customers their daily brew faster with quick order entry and seamless integrated payments. Effortlessly manage your inventory of beans, pastries, and supplies.',
      imageUrl: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&h=400&fit=crop',
      slideFrom: 'left'
    },
    {
      id: 3,
      icon: '🍴',
      title: 'Cloud Kitchens',
      description: 'Optimize delivery-focused operations with reduced online order integration and kitchen display systems. Ensure every order is accurate and sent out on time.',
      imageUrl: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop',
      slideFrom: 'right'
    }
  ];

  useGSAP(() => {
    // Set initial states
    gsap.set(titleRef.current, { opacity: 0, y: 30 });
    
    // Set initial states for cards and images
    cardRefs.current.forEach((card, index) => {
      if (card) {
        gsap.set(card.querySelector('.card-content'), { opacity: 0, x: -100 });
        gsap.set(card.querySelector('.card-image'), { 
          opacity: 0, 
          x: servicesData[index].slideFrom === 'right' ? 200 : -200,
          scale: 0.8
        });
      }
    });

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

    // Animate each service card
    cardRefs.current.forEach((card, index) => {
      if (card) {
        const content = card.querySelector('.card-content');
        const image = card.querySelector('.card-image');
        
        // Create timeline for each card
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        });

        // Animate content from left
        tl.to(content, {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: 'power3.out'
        });

        // Animate image from side (staggered)
        tl.to(image, {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1.2,
          ease: 'back.out(1.7)'
        }, '-=0.5');
      }
    });
  }, []);

  const addToCardRefs = (el, index) => {
    if (el && !cardRefs.current.includes(el)) {
      cardRefs.current[index] = el;
    }
  };

  const handleLearnMore = (service) => {
    alert(`Learn more about ${service}! Connect your backend here.`);
  };

  return (
    <section className="services-section" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title" ref={titleRef}>Who we serve</h2>
        
        <div className="services-grid">
          {servicesData.map((service, index) => (
            <div 
              key={service.id}
              className={`service-card ${index % 2 === 1 ? 'reverse' : ''}`}
              ref={(el) => addToCardRefs(el, index)}
            >
              <div className="card-content">
                <span className="card-icon">{service.icon}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <button 
                  className="learn-more"
                  onClick={() => handleLearnMore(service.title)}
                >
                  Learn more →
                </button>
              </div>
              
              <div className="card-image-container">
                <div className="card-image">
                  <img 
                    src={service.imageUrl} 
                    alt={`${service.title} Interior`}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
