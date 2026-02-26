import React from 'react';
import Hero from '../components/Hero';
import OrderEntry from '../components/OrderEntry';
import Mission from '../components/Mission';
import Menu from '../components/Menu';
import FlavorSection from '../components/FlavorSection';

const Home = () => {
  return (
    <>
      <Hero />
      <OrderEntry />
      <Mission />
      <Menu />
      <FlavorSection />
    </>
  );
};

export default Home;
