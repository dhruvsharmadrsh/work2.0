import React, { useState, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './PricingSection.css';

gsap.registerPlugin(ScrollTrigger);

const PricingSection = () => {
  const [isYearly, setIsYearly] = useState(false);
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const cardsContainerRef = useRef(null);
  const cardsRef = useRef([]);

  // Reordered: Enterprise → Founders → Basic
  const pricingPlans = [
    {
      id: 'enterprise',
      title: 'Enterprise',
      description: 'Comprehensive solution for multi-location enterprises.',
      features: [
        'Everything in Founders Package, plus:',
        'Multi-Outlet Management',
        'AI Sales Forecasting',
        'Priority Phone Support',
        'Table & Floor Plan Management',
        'Customer Loyalty Program'
      ],
      contact: true
    },
    {
      id: 'founders',
      title: 'Founders Package',
      description: 'For established businesses looking to scale and optimize.',
      monthlyPrice: 5000,
      yearlyPrice: 48000,
      features: [
        'Everything in Basic Package, plus:',
        'Advanced Inventory Management',
        'Up to 2 Branch Licenses Included'
      ],
      popular: true
    },
    {
      id: 'basic',
      title: 'Basic Package',
      description: 'Perfect for new restaurants and cafes getting started.',
      monthlyPrice: 4500,
      yearlyPrice: 43200,
      features: [
        'Basic POS System',
        'Menu Management',
        'Real-time Sales Tracking',
        'Email Support',
        '2 Hardware Units Included'
      ]
    }
  ];

  useGSAP(() => {
    // Performance optimization
    gsap.config({
      force3D: true,
      nullTargetWarn: false
    });

    // Set initial states - all cards centered (optimized)
    gsap.set(cardsRef.current, {
      x: (index) => {
        // Calculate center position more efficiently
        const containerWidth = cardsContainerRef.current.offsetWidth;
        const cardWidth = 320; // approximate card width
        const totalCardsWidth = cardWidth * 3 + 64; // 3 cards + gaps
        const startX = (containerWidth - totalCardsWidth) / 2;
        const targetX = startX + (cardWidth + 32) * index;
        const centerX = containerWidth / 2 - cardWidth / 2;
        return centerX - targetX;
      },
      y: 20,
      opacity: 0,
      scale: 0.85,
      rotationY: 15,
      transformOrigin: "center center",
      force3D: true
    });

    // Title animation
    gsap.fromTo(titleRef.current, {
      opacity: 0,
      y: 30
    }, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 85%',
        toggleActions: 'play none none reverse'
      }
    });

    // Cards animation - from center to positions (Enterprise first)
    gsap.to(cardsRef.current, {
      x: 0,
      y: 0,
      opacity: 1,
      scale: 1,
      rotationY: 0,
      duration: 0.8,
      stagger: {
        amount: 0.6,
        from: "start" // Enterprise animates first
      },
      ease: 'power2.out',
      scrollTrigger: {
        trigger: cardsContainerRef.current,
        start: 'top 80%',
        toggleActions: 'play none none reverse'
      }
    });
  }, []);

  const addToCardsRef = (el, index) => {
    if (el) {
      cardsRef.current[index] = el;
    }
  };

  const getPrice = (plan) => {
    if (plan.contact) return 'Contact for pricing';
    const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
    return `₹${price.toLocaleString('en-IN')}${isYearly ? '/yr' : '/mo'}`;
  };

  const handleSignUp = (planTitle) => {
    alert(`Sign up for ${planTitle}! Connect your payment system here.`);
  };

  const handleChoosePlan = () => {
    alert('Choose Your Plan! Connect your consultation system here.');
  };

  return (
    <section className="pricing-section" ref={sectionRef}>
      <div className="pricing-container">
        <div className="pricing-header" ref={titleRef}>
          <h2>Find the perfect plan</h2>
          <p>Start for free, then grow with us. Simple, transparent pricing.</p>
          
          <div className="toggle-switch">
            <span className={!isYearly ? 'active' : ''}>Monthly</span>
            <label className="switch">
              <input 
                type="checkbox" 
                checked={isYearly} 
                onChange={() => setIsYearly(!isYearly)}
                aria-label="Toggle billing period"
              />
              <span className="slider"></span>
            </label>
            <span className={isYearly ? 'active' : ''}>Yearly (Save 20%)</span>
          </div>
        </div>

        <div className="pricing-cards-container" ref={cardsContainerRef}>
          <div className="pricing-cards">
            {pricingPlans.map((plan, index) => (
              <div 
                key={plan.id}
                className={`pricing-card ${plan.popular ? 'popular' : ''}`}
                ref={(el) => addToCardsRef(el, index)}
              >
                {plan.popular && <div className="popular-badge">Most Popular</div>}
                
                <h3>{plan.title}</h3>
                <p className="plan-description">{plan.description}</p>
                <div className="price">{getPrice(plan)}</div>
                
                <ul className="features-list">
                  {plan.features.map((feature, idx) => (
                    <li key={idx}>
                      <span className="checkmark">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <button 
                  className="signup-btn"
                  onClick={() => handleSignUp(plan.title)}
                >
                  Sign Up
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="pricing-footer">
          <h3>Still not sure which plan is right for you?</h3>
          <p>Let us help you find the perfect fit for your business needs.</p>
          <button className="choose-plan-btn" onClick={handleChoosePlan}>
            Choose Your Plan
          </button>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
