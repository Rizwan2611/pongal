import React from 'react';
import Hero from './components/Hero';
import TraditionsAndAbout from './components/TraditionsAndAbout';
import PongalTimeline from './components/PongalTimeline';
import VisualCulture from './components/VisualCulture';
import Community from './components/Community';
import Footer from './components/Footer';

function App() {
  return (
    <main className="relative z-10 selection:bg-gold-muted/30">
      <div className="festival-border-top"></div>
      <div className="fixed inset-0 z-0 bg-kolam-pattern pointer-events-none" />
      <Hero />
      <PongalTimeline />
      <TraditionsAndAbout />
      <VisualCulture />
      <Community />
      <Footer />
    </main>
  );
}

export default App;
