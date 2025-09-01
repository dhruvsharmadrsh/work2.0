import React, { useState } from 'react';
import Loading from './components/Loading/Loading';
import Navigation from './components/Navigation/Navigation';
import Hero from './components/Hero/Hero';
import ServicesSection from './components/ServicesSection/ServicesSection';
import FeatureCards from './components/FeatureCards/FeatureCards';
import './styles/globals.css';
import './App.css';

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
          <ServicesSection />
          <FeatureCards />
        </>
      )}
    </div>
  );
}

export default App;
