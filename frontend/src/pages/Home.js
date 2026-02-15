import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Scissors, Heart, Phone } from 'lucide-react';
import Navbar from '../components/Navbar';

const translations = {
  en: {
    hero_title: "Welcome to Prasanna's ThreadLine Studio",
    hero_subtitle: "Traditional craftsmanship meets modern elegance",
    hero_cta: "Browse Designs",
    hero_contact: "Contact Us",
    services_title: "Our Services",
    custom: "Custom Embroidery",
    custom_desc: "Personalized designs tailored to your vision",
    bridal: "Bridal Collection",
    bridal_desc: "Stunning designs for your special day",
    traditional: "Traditional Wear",
    traditional_desc: "Authentic Indian embroidery patterns",
    featured_title: "Featured Designs",
    view_all: "View All Designs",
    location: "Ballari, Karnataka",
    phone: "9676193479"
  },
  hi: {
    hero_title: "प्रसन्ना की थ्रेडलाइन स्टूडियो में आपका स्वागत है",
    hero_subtitle: "पारंपरिक शिल्प कौशल आधुनिक लालित्य से मिलता है",
    hero_cta: "डिज़ाइन ब्राउज़ करें",
    hero_contact: "संपर्क करें",
    services_title: "हमारी सेवाएं",
    custom: "कस्टम एम्ब्रॉइडरी",
    custom_desc: "आपकी दृष्टि के अनुरूप व्यक्तिगत डिज़ाइन",
    bridal: "दुल्हन संग्रह",
    bridal_desc: "आपके विशेष दिन के लिए शानदार डिज़ाइन",
    traditional: "पारंपरिक पहनावा",
    traditional_desc: "प्रामाणिक भारतीय कढ़ाई पैटर्न",
    featured_title: "विशेष रुप से प्रदर्शित डिज़ाइन",
    view_all: "सभी डिज़ाइन देखें",
    location: "बल्लारी, कर्नाटक",
    phone: "9676193479"
  },
  kn: {
    hero_title: "ಪ್ರಸನ್ನ ಥ್ರೆಡ್‌ಲೈನ್ ಸ್ಟುಡಿಯೋಗೆ ಸ್ವಾಗತ",
    hero_subtitle: "ಪಾರಂಪರಿಕ ಶಿಲ್ಪಕಲೆ ಆಧುನಿಕ ಸುಂದರತೆಯನ್ನು ಸಂಧಿಸುತ್ತದೆ",
    hero_cta: "ವಿನ್ಯಾಸಗಳನ್ನು ನೋಡಿ",
    hero_contact: "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ",
    services_title: "ನಮ್ಮ ಸೇವೆಗಳು",
    custom: "ಕಸ್ಟಮ್ ಧಾಗೆ ಕೆಲಸ",
    custom_desc: "ನಿಮ್ಮ ಕಲ್ಪನೆಗೆ ಅನುಗುಣವಾಗಿ ವಿನ್ಯಾಸಗೊಂದಿಗೆ",
    bridal: "ವಧು ಸಂಗ್ರಹ",
    bridal_desc: "ನಿಮ್ಮ ವಿಶೇಷ ದಿನಕ್ಕೆ ಆಕರ್ಷಕ ವಿನ್ಯಾಸಗಳು",
    traditional: "ಪಾರಂಪರಿಕ ಉಡುಗೆ",
    traditional_desc: "ಪ್ರಾಮಾಣಿಕ ಭಾರತೀಯ ಧಾಗೆ ನಮೂನೆಗಳು",
    featured_title: "ಪ್ರಮುಖ ವಿನ್ಯಾಸಗಳು",
    view_all: "ಎಲ್ಲಾ ವಿನ್ಯಾಸಗಳನ್ನು ನೋಡಿ",
    location: "ಬಳ್ಳಾರಿ, ಕರ್ನಾಟಕ",
    phone: "9676193479"
  },
  te: {
    hero_title: "ప్రసన్న యొక్క థ్రెడ్‌లైన్ స్టూడియోకు స్వాగతం",
    hero_subtitle: "సాంప్రదాయక శిల్పం ఆధునిక అందంను కలుసుతుంది",
    hero_cta: "డిజైన్లను చూడండి",
    hero_contact: "మమ్మల్ని సంప్రదించండి",
    services_title: "మా సేవలు",
    custom: "కస్టమ్ ఎంబ్రొయిడరీ",
    custom_desc: "మీ కలలో తయారు చేయబడిన డిజైన్లు",
    bridal: "పెళ్ళి కలక్షన్",
    bridal_desc: "మీ ప్రత్యేక రోజు కోసం ఆకర్షకమైన డిజైన్లు",
    traditional: "సాంప్రదాయక వస్త్రాలు",
    traditional_desc: "అసలైన భారతీయ ఎంబ్రొయిడరీ పాటర్న్స్",
    featured_title: "ప్రముఖ డిజైన్లు",
    view_all: "అన్ని డిజైన్లను చూడండి",
    location: "బల్లారీ, కర్నాటక",
    phone: "9676193479"
  }
};

function Home() {
  const [language, setLanguage] = useState('en');
  const t = translations[language];

  return (
    <div data-testid="home-page">
      <Navbar language={language} onLanguageChange={setLanguage} />
      
      <section
        className="min-h-screen flex items-center justify-center relative"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1724856605022-106d6dd6e842)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
        data-testid="hero-section"
      >
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="relative z-10 text-center px-4 animate-fade-in-up">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-shadow-gold" data-testid="hero-title">
            {t.hero_title}
          </h1>
          <p className="text-lg sm:text-xl mb-8 text-gray-300" data-testid="hero-subtitle">
            {t.hero_subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/gallery" className="btn-primary" data-testid="browse-designs-button">
              {t.hero_cta}
            </Link>
            <a
              href="https://wa.me/919676193479"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
              data-testid="whatsapp-hero-button"
            >
              <Phone size={20} />
              {t.hero_contact}
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 px-4" data-testid="services-section">
        <div className="container mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 gold-text" data-testid="services-title">
            <Sparkles className="inline mr-2" size={32} />
            {t.services_title}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#121212] p-6 rounded-xl border border-white/5 text-center hover:bg-[#1c1c1c] transition-all" data-testid="service-card-custom">
              <Scissors className="w-12 h-12 gold-text mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">{t.custom}</h3>
              <p className="text-gray-400">{t.custom_desc}</p>
            </div>
            
            <div className="bg-[#121212] p-6 rounded-xl border border-white/5 text-center hover:bg-[#1c1c1c] transition-all" data-testid="service-card-bridal">
              <Heart className="w-12 h-12 gold-text mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">{t.bridal}</h3>
              <p className="text-gray-400">{t.bridal_desc}</p>
            </div>
            
            <div className="bg-[#121212] p-6 rounded-xl border border-white/5 text-center hover:bg-[#1c1c1c] transition-all" data-testid="service-card-traditional">
              <Sparkles className="w-12 h-12 gold-text mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">{t.traditional}</h3>
              <p className="text-gray-400">{t.traditional_desc}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-[#121212]" data-testid="cta-section">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-8" data-testid="cta-title">
            {t.featured_title}
          </h2>
          <Link to="/gallery" className="btn-primary" data-testid="view-all-designs-button">
            {t.view_all}
          </Link>
        </div>
      </section>

      <footer className="py-8 px-4 border-t border-white/10 text-center" data-testid="footer">
        <p className="text-gray-400">© 2026 PRASANNA LAKSHMI</p>
        <p className="text-gray-500 mt-2">
          {t.location} | {t.phone}
        </p>
      </footer>
    </div>
  );
}

export default Home;