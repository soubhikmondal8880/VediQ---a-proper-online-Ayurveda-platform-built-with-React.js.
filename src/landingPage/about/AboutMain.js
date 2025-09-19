// src/landingPage/about/AboutMain.js
import React from 'react';
import Navbar from '../Navbar';   
import AboutUs from './AboutUs';   // ✅ same folder
import Footer from '../Footer';   

function AboutMain() {
  return (
    <>
      <Navbar />
      <AboutUs />
      <Footer />
    </>
  );
}

export default AboutMain;
