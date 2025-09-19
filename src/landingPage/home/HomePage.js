import React from 'react';
import NavBar from "../Navbar";
import Hero from "./Hero";
import BestSellers from "./BestSellers";
import Customers from "./Customers";
import Teams from "./Teams";
import AboutUs from './AboutUs';
import Awards from "./Awards";
import Footer from "../Footer";



function HomePage() {
    return ( 
        <> 
        <NavBar/>
        <Hero/>
        <BestSellers/>
        <Customers/>
        <Teams/>
        <AboutUs/>
        <Awards/>
        <Footer/>



        </>
     );
}

export default HomePage;