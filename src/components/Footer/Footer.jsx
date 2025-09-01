import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Footer.css';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animation for footer content
      gsap.fromTo(contentRef.current,
        { 
          opacity: 0, 
          y: 50 
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 85%",
            toggleActions: "play none none none"
          }
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="footer">
      <div className="footer-container">
        <div ref={contentRef} className="footer-content">
          {/* Brand Section */}
          <div className="footer-brand">
            <h3 className="footer-logo">Cul AI</h3>
            <p className="footer-description">
              Comprehensive restaurant and inventory management platform with integrated POS 
              system. Streamline your operations and grow your business.
            </p>
            <p className="footer-copyright">
              © 2025 Cul AI. All rights reserved.
            </p>
          </div>

          {/* Quick Links Section */}
          <div className="footer-section">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="/pricing" className="footer-link">Pricing</a></li>
              <li><a href="/find-your-plan" className="footer-link">Find Your Plan</a></li>
              <li><a href="/get-started" className="footer-link">Get Started</a></li>
            </ul>
          </div>

          {/* Support Section */}
          <div className="footer-section">
            <h4 className="footer-heading">Support</h4>
            <ul className="footer-links">
              <li><a href="/contact-support" className="footer-link">Contact Support</a></li>
              <li><a href="/documentation" className="footer-link">Documentation</a></li>
              <li><a href="/faq" className="footer-link">FAQ</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
