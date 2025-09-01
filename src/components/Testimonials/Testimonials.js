import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Testimonials.css';

gsap.registerPlugin(ScrollTrigger);

const Testimonials = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const quoteRef = useRef(null);
  const clientsRef = useRef([]);
  const progressRef = useRef(null);
  
  const [activeIndex, setActiveIndex] = useState(1); // Start with Michael Chen (index 1)
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      position: "Owner, The Corner Bistro",
      quote: "Managing staff across multiple outlets used to be a nightmare. Now, it's streamlined and simple. The AI insights also help us forecast staffing needs accurately.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "Michael Chen",
      position: "Head Chef, Urban Spoon",
      quote: "The menu and recipe management features are incredibly intuitive. We've saved countless hours and significantly reduced our food costs. I can't recommend it enough.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      position: "Operations Manager, Brew & Co.",
      quote: "The analytics and reporting features give us insights we never had before. It's been a game-changer for our business growth and operational efficiency.",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
    }
  ];

  // Auto-rotation logic
  useEffect(() => {
    if (!isAutoPlay) return;

    const interval = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % testimonials.length);
    }, 4000); // Change every 4 seconds

    return () => clearInterval(interval);
  }, [isAutoPlay, testimonials.length]);

  // Animation effects
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial setup
      gsap.set([titleRef.current, subtitleRef.current], { 
        opacity: 0, 
        y: 50 
      });
      
      gsap.set([quoteRef.current], { 
        opacity: 0, 
        x: -100 
      });

      gsap.set(clientsRef.current, { 
        opacity: 0, 
        x: 100,
        stagger: 0.1
      });

      // Main entrance timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });

      tl.to(titleRef.current, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out"
      })
      .to(subtitleRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out"
      }, "-=0.5")
      .to(quoteRef.current, {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: "power3.out"
      }, "-=0.3")
      .to(clientsRef.current, {
        opacity: 1,
        x: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "back.out(1.7)"
      }, "-=0.5");

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Quote change animation
  useEffect(() => {
    if (quoteRef.current) {
      gsap.fromTo(quoteRef.current, 
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }
      );
    }
  }, [activeIndex]);

  // Progress bar animation
  useEffect(() => {
    if (progressRef.current && isAutoPlay) {
      gsap.fromTo(progressRef.current,
        { scaleX: 0 },
        { 
          scaleX: 1, 
          duration: 4,
          ease: "none",
          transformOrigin: "left center"
        }
      );
    }
  }, [activeIndex, isAutoPlay]);

  const handleClientClick = (index) => {
    setActiveIndex(index);
    setIsAutoPlay(false);
    
    // Restart autoplay after 8 seconds
    setTimeout(() => {
      setIsAutoPlay(true);
    }, 8000);
  };

  return (
    <section ref={sectionRef} className="testimonials-section">
      <div className="container">
        <h2 ref={titleRef} className="testimonials-title">
          What our clients say
        </h2>
        <p ref={subtitleRef} className="testimonials-subtitle">
          Discover how businesses like yours are leveraging our platform to drive growth and operational excellence.
        </p>
        
        <div className="testimonials-content">
          {/* Quote Section - Left Side */}
          <div ref={quoteRef} className="quote-section">
            <p className="main-quote">"{testimonials[activeIndex].quote}"</p>
          </div>
          
          {/* Clients Section - Right Side */}
          <div className="clients-section">
            {testimonials.map((client, index) => (
              <div
                key={client.id}
                ref={el => clientsRef.current[index] = el}
                className={`client-profile ${activeIndex === index ? 'active' : ''}`}
                onClick={() => handleClientClick(index)}
              >
                <div className="client-avatar">
                  <img src={client.avatar} alt={client.name} />
                </div>
                <div className="client-info">
                  <h4 className="client-name">{client.name}</h4>
                  <p className="client-position">{client.position}</p>
                </div>
                {/* Progress Bar - only show on active client */}
                {activeIndex === index && (
                  <div className="progress-bar">
                    <div ref={progressRef} className="progress-fill"></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
