
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Landing from './pages/Landing';
import PostLanding from './pages/PostLanding';
import Contact from './pages/Contact';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CookieConsent from './components/CookieConsent';
import CustomCursor from './components/CustomCursor';
import './App.css';

import SobreNosotros from './pages/SobreNosotros';
import TerminosServicio from './pages/TerminosServicio';
import PoliticaPrivacidad from './pages/PoliticaPrivacidad';

// Componente que maneja el layout condicional
function AppContent() {
  const location = useLocation();
  const hideLayout = location.pathname === '/contacto';

  return (
    <>
      {!hideLayout && <Navbar />}
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/post-landing" element={<PostLanding />} />
        <Route path="/contacto" element={<Contact />} />
        <Route path="/sobre-nosotros" element={<SobreNosotros />} />
        <Route path="/terminos" element={<TerminosServicio />} />
        <Route path="/privacidad" element={<PoliticaPrivacidad />} />
      </Routes>
      {!hideLayout && <Footer />}
      {!hideLayout && <CookieConsent />}
    </>
  );
}

function App() {
  return (
    <div className="app-container">
      <CustomCursor />
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </div>
  );
}

export default App;
