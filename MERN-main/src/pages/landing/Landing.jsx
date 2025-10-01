// src/pages/landing/Landing.jsx
import React from 'react';
import NavBar from '../../global/components/navBar/NavBar';
import TabBar from '../../global/components/navBar/TabBar';
import Hero from './components/hero';
import ImageCollection from './components/imageCollection';
const Landing = () => {
  return (
    <div>
      <NavBar />
      <TabBar />
      <Hero/>
      <ImageCollection/>
    </div>
  );
};

export default Landing;
