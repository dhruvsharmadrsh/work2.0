import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import './Loading.css';

const Loading = ({ onComplete }) => {
  const loadingRef = useRef(null);
  const logoRef = useRef(null);
  const dotsRef = useRef([]);
  const progressRef = useRef(null);
  const textRef = useRef(null);

  useGSAP(() => {
    // Create master timeline
    const masterTl = gsap.timeline();
    
    // Logo animation
    masterTl.fromTo(logoRef.current, 
      { scale: 0, rotation: -180, opacity: 0 },
      { scale: 1, rotation: 0, opacity: 1, duration: 1, ease: 'back.out(1.7)' }
    );

    // Dots animation
    masterTl.fromTo(dotsRef.current,
      { scale: 0, opacity: 0 },
      { 
        scale: 1, 
        opacity: 1, 
        duration: 0.5, 
        stagger: 0.1, 
        ease: 'back.out(1.7)' 
      }, '-=0.5'
    );

    // Text reveal
    masterTl.fromTo(textRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.3'
    );

    // Progress animation
    masterTl.fromTo(progressRef.current,
      { scaleX: 0 },
      { 
        scaleX: 1, 
        duration: 2.5, 
        ease: 'power2.out',
        onComplete: () => {
          // Exit animation
          gsap.to(loadingRef.current, {
            opacity: 0,
            scale: 0.8,
            duration: 0.8,
            ease: 'power3.in',
            onComplete
          });
        }
      }, '-=0.5'
    );

    // Continuous logo pulse
    gsap.to(logoRef.current, {
      scale: 1.1,
      duration: 1,
      repeat: -1,
      yoyo: true,
      ease: 'power2.inOut'
    });

    // Dots floating animation
    dotsRef.current.forEach((dot, index) => {
      gsap.to(dot, {
        y: -10,
        duration: 1 + index * 0.2,
        repeat: -1,
        yoyo: true,
        ease: 'power2.inOut',
        delay: index * 0.2
      });
    });

  }, [onComplete]);

  const addToDotsRef = (el, index) => {
    if (el) dotsRef.current[index] = el;
  };

  return (
    <div className="advanced-loading" ref={loadingRef}>
      <div className="loading-container">
        {/* Animated Logo */}
        <div className="advanced-logo" ref={logoRef}>
          <div className="logo-ring">
            <div className="logo-inner">CULai</div>
          </div>
        </div>

        {/* Floating Dots */}
        <div className="loading-dots">
          {[...Array(5)].map((_, index) => (
            <div 
              key={index}
              className="loading-dot" 
              ref={(el) => addToDotsRef(el, index)}
            />
          ))}
        </div>

        {/* Loading Text */}
        <div className="loading-message" ref={textRef}>
          <h3>Preparing Your Restaurant Experience</h3>
          <p>Just a moment while we set everything up...</p>
        </div>

        {/* Progress Line */}
        <div className="progress-line">
          <div className="progress-fill-advanced" ref={progressRef}></div>
        </div>
      </div>

      {/* Background Animation */}
      <div className="bg-animation">
        <div className="bg-circle circle-1"></div>
        <div className="bg-circle circle-2"></div>
        <div className="bg-circle circle-3"></div>
      </div>
    </div>
  );
};

export default Loading;
