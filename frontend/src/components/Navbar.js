import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Globe } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const translations = {
  en: { home: 'Home', gallery: 'Gallery', about: 'About', contact: 'Contact', admin: 'Admin', upload: 'Upload', login: 'Login' },
  kn: { home: 'ಮುಖಪುಟ', gallery: 'ಗ್ಯಾಲರಿ', about: 'ನಮ್ಮ ಬಗ್ಗೆ', contact: 'ಸಂಪರ್ಕಿಸಿ', admin: 'ನಿರ್ವಾಹಕ', upload: 'ಅಪ್ಲೋಡ್', login: 'ಲಾಗಿನ್' },
  te: { home: 'హోమ్', gallery: 'గ్యాలరీ', about: 'మా గురించి', contact: 'సంప్రదించండి', admin: 'అడ్మిన్', upload: 'అప్‌లోడ్', login: 'లాగిన్' },
  hi: { home: 'होम', gallery: 'गैलरी', about: 'हमारे बारे में', contact: 'संपर्क करें', admin: 'एडमिन', upload: 'अपलोड', login: 'लॉगिन' }
};

function Navbar({ language, onLanguageChange }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const t = translations[language];

  useEffect(() => {
    axios.get(`${BACKEND_URL}/api/auth/me`, { withCredentials: true })
      .then(response => setUser(response.data))
      .catch(() => setUser(null));
  }, []);

  const handleLogin = () => {
    // REMINDER: DO NOT HARDCODE THE URL, OR ADD ANY FALLBACKS OR REDIRECT URLS, THIS BREAKS THE AUTH
    const redirectUrl = window.location.origin + '/gallery';
    window.location.href = `https://auth.emergentagent.com/?redirect=${encodeURIComponent(redirectUrl)}`;
  };

  const handleLogout = async () => {
    try {
      await axios.post(`${BACKEND_URL}/api/auth/logout`, {}, { withCredentials: true });
      setUser(null);
      navigate('/');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-white/10">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3" data-testid="navbar-logo-link">
            <img src="/logo.png" alt="Prasanna Lakshmi" className="h-12 w-12" />
            <span className="text-xl font-bold gold-text hidden sm:inline">PRASANNA LAKSHMI</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="hover-gold" data-testid="navbar-home-link">{t.home}</Link>
            <Link to="/gallery" className="hover-gold" data-testid="navbar-gallery-link">{t.gallery}</Link>
            <Link to="/about" className="hover-gold" data-testid="navbar-about-link">{t.about}</Link>
            <Link to="/contact" className="hover-gold" data-testid="navbar-contact-link">{t.contact}</Link>
            {user?.is_admin && (
              <>
                <Link to="/upload" className="hover-gold" data-testid="navbar-upload-link">{t.upload}</Link>
                <Link to="/admin" className="hover-gold" data-testid="navbar-admin-link">{t.admin}</Link>
              </>
            )}
            
            <div className="flex items-center gap-2" data-testid="language-selector">
              <Globe className="w-4 h-4 gold-text" />
              <select
                value={language}
                onChange={(e) => onLanguageChange(e.target.value)}
                className="bg-transparent border border-white/10 rounded px-2 py-1 text-sm"
                data-testid="language-dropdown"
              >
                <option value="en" style={{background: '#121212'}}>English</option>
                <option value="hi" style={{background: '#121212'}}>हिंदी</option>
                <option value="kn" style={{background: '#121212'}}>ಕನ್ನಡ</option>
                <option value="te" style={{background: '#121212'}}>తెలుగు</option>
              </select>
            </div>

            {user && (
              <button onClick={handleLogout} className="btn-secondary" data-testid="logout-button">
                Logout
              </button>
            )}
            
            {!user && (
              <button onClick={handleLogin} className="btn-primary" data-testid="login-button">
                {t.login}
              </button>
            )}
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white"
            data-testid="mobile-menu-button"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 flex flex-col gap-4" data-testid="mobile-menu">
            <Link to="/" className="hover-gold" onClick={() => setIsMenuOpen(false)} data-testid="mobile-home-link">{t.home}</Link>
            <Link to="/gallery" className="hover-gold" onClick={() => setIsMenuOpen(false)} data-testid="mobile-gallery-link">{t.gallery}</Link>
            <Link to="/about" className="hover-gold" onClick={() => setIsMenuOpen(false)} data-testid="mobile-about-link">{t.about}</Link>
            <Link to="/contact" className="hover-gold" onClick={() => setIsMenuOpen(false)} data-testid="mobile-contact-link">{t.contact}</Link>
            {user?.is_admin && (
              <>
                <Link to="/upload" className="hover-gold" onClick={() => setIsMenuOpen(false)} data-testid="mobile-upload-link">{t.upload}</Link>
                <Link to="/admin" className="hover-gold" onClick={() => setIsMenuOpen(false)} data-testid="mobile-admin-link">{t.admin}</Link>
              </>
            )}
            
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 gold-text" />
              <select
                value={language}
                onChange={(e) => onLanguageChange(e.target.value)}
                className="bg-transparent border border-white/10 rounded px-2 py-1 text-sm"
              >
                <option value="en" style={{background: '#121212'}}>English</option>
                <option value="hi" style={{background: '#121212'}}>हिंदी</option>
                <option value="kn" style={{background: '#121212'}}>ಕನ್ನಡ</option>
                <option value="te" style={{background: '#121212'}}>తెలుగు</option>
              </select>
            </div>

            {user && (
              <button onClick={handleLogout} className="btn-secondary w-fit">
                Logout
              </button>
            )}
            
            {!user && (
              <button onClick={handleLogin} className="btn-primary w-fit" data-testid="mobile-login-button">
                {t.login}
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;