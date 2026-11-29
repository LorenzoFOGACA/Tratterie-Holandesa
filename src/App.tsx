import React from 'react';
import { StaffPortal } from './staff/StaffPortal';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ExperienceSection } from './components/ExperienceSection';
import { AboutSection } from './components/AboutSection';
import { MenuSection } from './components/MenuSection';
import { GallerySection } from './components/GallerySection';
import { LocationSection } from './components/LocationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export const App: React.FC = () => {
  if (window.location.pathname.startsWith('/staff')) return <StaffPortal />;
  return (
    <>
      <Navbar />
      <main><div style={{padding:16,display:'flex',gap:16,flexWrap:'wrap'}}><a href="/reservations">Reservar mesa</a><a href="/events">Eventos</a><a href="/private-events">Alugue nosso restaurante</a><a href="/staff">Área interna</a></div>
        <HeroSection />
        <div className="hairline-divider" />
        <ExperienceSection />
        <AboutSection />
        <MenuSection />
        <GallerySection />
        <LocationSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
};

export default App;
