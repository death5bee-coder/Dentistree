import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import About from '../components/About';
import Reviews from '../components/Reviews';
import ContactInfo from '../components/ContactInfo';

interface HomeProps {
  onShowLeadMagnet: () => void;
}

const Home: React.FC<HomeProps> = ({ onShowLeadMagnet }) => {
  return (
    <div>
      <Hero onShowLeadMagnet={onShowLeadMagnet} />
      <Services />
      <About />
      <Reviews />
      <ContactInfo />
    </div>
  );
};

export default Home;