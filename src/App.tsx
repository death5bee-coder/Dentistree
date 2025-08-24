import React, { useState } from 'react';
import Header from './components/Header';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Footer from './components/Footer';
import LeadMagnet from './components/LeadMagnet';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [showLeadMagnet, setShowLeadMagnet] = useState(false);

  const renderPage = () => {
    switch (currentPage) {
      case 'about':
        return <About />;
      case 'services':
        return <Services />;
      case 'contact':
        return <Contact />;
      default:
        return <Home onShowLeadMagnet={() => setShowLeadMagnet(true)} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header currentPage={currentPage} onNavigate={setCurrentPage} />
      <main>
        {renderPage()}
      </main>
      <Footer />
      {showLeadMagnet && (
        <LeadMagnet onClose={() => setShowLeadMagnet(false)} />
      )}
    </div>
  );
}

export default App;