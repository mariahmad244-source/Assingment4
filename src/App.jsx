import React, { useEffect } from 'react';
import Header from './component/Header';
import Hero from './component/Hero';
import Menu from './component/Menu';
import Reviews from './component/Reviews';
import Social from './component/Social';
import Contact from './component/Contact';
import Footer from './component/Footer';

export default function App() {

  return (
    <div className="bg-dark text-white">      
      <Header />
      <main>
        <Hero />
        <Menu />
        <Reviews />
        <Social />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}