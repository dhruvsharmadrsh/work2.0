import React, { useState } from 'react';
import Loading from './components/Loading/Loading';
import Navigation from './components/Navigation/Navigation';
import Hero from './components/Hero/Hero';
import ServicesSection from './components/ServicesSection/ServicesSection';

import './styles/globals.css';
import LiveSection from './components/LiveSection/LiveSection';
import './App.css';

import PricingSection from './components/PricingSection/PricingSection';

import Testimonials from './components/Testimonials/Testimonials';

import FAQ from './components/FAQ/FAQ';
import AllInOnePlatform from './components/AllInOnePlatform/AllInOnePlatform';

import Footer from './components/Footer/Footer';

import VideoSection from './components/VideoSection/VideoSection';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  return (
    <div className="App">
      {isLoading ? (
        <Loading onComplete={handleLoadingComplete} />
      ) : (
        <>
          <Navigation />
          <Hero />
           <VideoSection />
          <LiveSection /> 
          <ServicesSection />
          <PricingSection />
          <Testimonials />
          <AllInOnePlatform />
          <FAQ />
          <Footer />
        </>
      )}
    </div>
  );
}

export default App;
