import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './FAQ.css';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null); // Changed from 0 to null
  const faqRefs = useRef([]);
  const contentRefs = useRef([]);
  const iconRefs = useRef([]);

  const faqData = [
    {
      question: "How does the POS system integrate with inventory management?",
      answer: "Our POS system offers seamless, real-time integration with inventory. Every sale automatically updates your stock levels, tracks ingredient usage for each recipe, and provides low-stock alerts to prevent shortages before they happen."
    },
    {
      question: "Is the system easy for new staff to learn and use?",
      answer: "Absolutely! Our system is designed with user-friendliness in mind. New staff can be trained in minutes with our intuitive interface, comprehensive onboarding materials, and built-in help system."
    },
    {
      question: "What kind of hardware is compatible with your software?",
      answer: "Our software is compatible with a wide range of hardware including tablets, smartphones, receipt printers, cash drawers, barcode scanners, and payment terminals. We support both iOS and Android devices."
    },
    {
      question: "What types of reports and analytics can I access?",
      answer: "You'll have access to comprehensive reports including sales analytics, inventory tracking, staff performance, customer insights, profit margins, and real-time dashboards to help you make informed business decisions."
    },
    {
      question: "What is the pricing model for the POS and inventory system?",
      answer: "We offer flexible pricing plans starting from basic packages for small businesses to enterprise solutions. Pricing includes software licensing, hardware options, training, and ongoing support. Contact us for a customized quote."
    }
  ];

  useEffect(() => {
    // Initial animation for FAQ items
    gsap.fromTo(faqRefs.current,
      { 
        opacity: 0, 
        y: 30 
      },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.6, 
        stagger: 0.1,
        ease: "power2.out"
      }
    );

    // Set all items to collapsed initially
    contentRefs.current.forEach((ref) => {
      if (ref) {
        gsap.set(ref, { height: 0 });
      }
    });

    // Set all icons to + (closed state)
    iconRefs.current.forEach((ref) => {
      if (ref) {
        gsap.set(ref, { rotation: 0 });
      }
    });
  }, []);

  const toggleFAQ = (index) => {
    const isCurrentlyActive = activeIndex === index;
    
    if (isCurrentlyActive) {
      // Close the currently active item
      setActiveIndex(null);
      
      gsap.to(contentRefs.current[index], {
        height: 0,
        duration: 0.3,
        ease: "power2.inOut"
      });
      
      gsap.to(iconRefs.current[index], {
        rotation: 0,
        duration: 0.3,
        ease: "power2.inOut"
      });
    } else {
      // Close previous active item if exists
      if (activeIndex !== null && contentRefs.current[activeIndex]) {
        gsap.to(contentRefs.current[activeIndex], {
          height: 0,
          duration: 0.3,
          ease: "power2.inOut"
        });
        gsap.to(iconRefs.current[activeIndex], {
          rotation: 0,
          duration: 0.3,
          ease: "power2.inOut"
        });
      }

      // Open new item
      setActiveIndex(index);
      
      gsap.to(contentRefs.current[index], {
        height: "auto",
        duration: 0.3,
        ease: "power2.inOut"
      });
      
      gsap.to(iconRefs.current[index], {
        rotation: 45, // Changed to 45 degrees for better X appearance
        duration: 0.3,
        ease: "power2.inOut"
      });

      // Add bounce effect to the question
      gsap.to(faqRefs.current[index], {
        scale: 1.02,
        duration: 0.1,
        yoyo: true,
        repeat: 1,
        ease: "power2.inOut"
      });
    }
  };

  return (
    <section className="faq-section">
      <div className="faq-container">
        <div className="faq-header">
          <h2>Frequently Asked Questions</h2>
          <p>Have questions? We have answers. If you can't find what you're looking for, feel free to contact us.</p>
        </div>
        
        <div className="faq-list">
          {faqData.map((item, index) => (
            <div 
              key={index}
              className={`faq-item ${activeIndex === index ? 'active' : ''}`}
              ref={el => faqRefs.current[index] = el}
              onClick={() => toggleFAQ(index)}
            >
              <div className="faq-question">
                <h3>{item.question}</h3>
                <div 
                  className="faq-icon"
                  ref={el => iconRefs.current[index] = el}
                >
                  +
                </div>
              </div>
              <div 
                className="faq-answer"
                ref={el => contentRefs.current[index] = el}
              >
                <div className="faq-answer-content">
                  <p>{item.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
