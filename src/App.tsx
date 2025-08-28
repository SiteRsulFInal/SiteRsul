import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Benefits from './components/Benefits';
import Structure from './components/Structure';
import Quality from './components/Quality';
import CTA from './components/CTA';
import InstagramSection from './components/Instagram';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Services />
      <Benefits />
      <Structure />
      <Quality />
      <CTA />
      <InstagramSection />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;