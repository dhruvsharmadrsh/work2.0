import React, { useState, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './AllInOnePlatform.css';

gsap.registerPlugin(ScrollTrigger);

const AllInOnePlatform = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const tabsRef = useRef([]);
  const contentRef = useRef(null);
  const imageRef = useRef(null);

  const tabs = [
    { key: 'inventory', label: 'Inventory', icon: '📦' },
    { key: 'recipes', label: 'Recipes', icon: '📚' },
    { key: 'staff', label: 'Staff', icon: '👥' },
    { key: 'pos', label: 'POS', icon: '💳' },
    { key: 'dashboard', label: 'Dashboard', icon: '📊' }
  ];

  const content = {
    inventory: {
      title: 'Inventory',
      description: 'Manage your stock levels, suppliers, and reorder automation to always keep your kitchen running smoothly. Track ingredients, receive alerts for low stock, and streamline your supply chain management.'
    },
    recipes: {
      title: 'Recipes',
      description: 'Digitize your recipes, calculate costs with precision, and ensure consistency across all your dishes. Create detailed recipe cards with ingredients, measurements, cooking instructions, and nutritional information.'
    },
    staff: {
      title: 'Staff',
      description: 'Organize staff schedules, track performance, and streamline communication across multiple locations efficiently and securely.'
    },
    pos: {
      title: 'POS',
      description: 'An integrated point-of-sale system that simplifies sales processing, inventory tracking, and reporting, all in one platform.'
    },
    dashboard: {
      title: 'Dashboard',
      description: 'Get a 360-degree view of your business with our comprehensive dashboard and analytics tools. Monitor sales performance, track key metrics, and analyze trends with real-time reporting.'
    }
  };


  const media = {
    inventory: [
      { 
        type: 'video', 
        src: 'https://dev.yatrasaathi.in/1.mp4', // Your inventory videoo-1556912999-02764f42bdaa?w=600&h=400&fit=crop'
      },
      { 
        type: 'image', 
        src: 'https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=300&h=200&fit=crop'
      }
    ],
    recipes: [
      { 
        type: 'image', 
        src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop'
      },
      { 
        type: 'image', 
        src: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300&h=200&fit=crop'
      }
    ],
    staff: [
      { 
        type: 'video', 
        src: 'https://dev.yatrasaathi.in/2.mp4', 
        poster: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&h=400&fit=crop'
      },
      { 
        type: 'image', 
        src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=300&h=200&fit=crop'
      }
    ],
    pos: [
      { 
        type: 'image', 
        src: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop'
      },
      { 
        type: 'image', 
        src: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=300&h=200&fit=crop'
      }
    ],
    dashboard: [
      { 
        type: 'image', 
        src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop'
      },
      { 
        type: 'image', 
        src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=200&fit=crop'
      }
    ]
  };

  // Rest of your useGSAP and other functions remain the same...
  useGSAP(() => {
    gsap.set(titleRef.current, { opacity: 0, y: 30 });
    gsap.set(tabsRef.current, { opacity: 0, y: 20 });
    gsap.set([contentRef.current, imageRef.current], { opacity: 0, x: 50 });

    gsap.to(titleRef.current, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        toggleActions: 'play none none reverse'
      }
    });

    gsap.to(tabsRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.platform-tabs',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
      }
    });

    gsap.to([contentRef.current, imageRef.current], {
      opacity: 1,
      x: 0,
      duration: 1,
      stagger: 0.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.platform-content',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
      }
    });
  }, []);

  const addToTabsRef = (el, index) => {
    if (el) {
      tabsRef.current[index] = el;
    }
  };

  const handleTabClick = (tabKey) => {
    setActiveTab(tabKey);
    
    gsap.fromTo([contentRef.current, imageRef.current], 
      { opacity: 0.5, scale: 0.98 },
      { 
        opacity: 1, 
        scale: 1, 
        duration: 0.5, 
        ease: 'power2.out',
        stagger: 0.1
      }
    );
  };

  // Function to render media (image or video)
  const renderMedia = (mediaItem, className) => {
    if (mediaItem.type === 'video') {
      return (
        <video 
          className={className}
          autoPlay 
          muted 
          loop 
          playsInline
          poster={mediaItem.poster}
        >
          <source src={mediaItem.src} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      );
    } else {
      return (
        <img 
          className={className}
          src={mediaItem.src} 
          alt={`${activeTab} interface`} 
        />
      );
    }
  };

  return (
    <section className="all-in-one-platform" ref={sectionRef}>
      <div className="platform-container">
        <div className="platform-header" ref={titleRef}>
          <h2>All-in-One Platform</h2>
          <p>From inventory to sales, our platform provides all the tools you need to run your restaurant efficiently.</p>
        </div>

        <div className="platform-tabs">
          {tabs.map((tab, index) => (
            <button 
              key={tab.key}
              className={`platform-tab ${activeTab === tab.key ? 'active' : ''}`}
              onClick={() => handleTabClick(tab.key)}
              ref={(el) => addToTabsRef(el, index)}
            >
              <span className="tab-icon">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        <div className="platform-content">
          <div className="content-card" ref={contentRef}>
            <h3>{content[activeTab].title}</h3>
            <p>{content[activeTab].description}</p>
          </div>

          <div className="images-container" ref={imageRef}>
            <div className="image-main">
              {renderMedia(media[activeTab][0], 'main-media')}
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default AllInOnePlatform;
