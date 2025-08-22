import React from 'react';
import NavBar from './Navbar/NavBar';
import Hero from './Hero/Hero';
import Features from './Features/Features';
import Footer from './Footer/Footer';


const Home = () => {
  return (
    <div className="home landing">
        <NavBar />
        <Hero />
        <Features />
        <Footer />
    </div>
  );
  
};

export default Home;

