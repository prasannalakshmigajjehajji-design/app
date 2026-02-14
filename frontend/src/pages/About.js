import React, { useState } from 'react';
import { Scissors, Heart, Sparkles } from 'lucide-react';
import Navbar from '../components/Navbar';

const translations = {
  en: {
    title: "About PRASANNA LAKSHMI",
    subtitle: "Master Tailor & Embroidery Artist",
    story_title: "Our Story",
    story_text: "Welcome to PRASANNA LAKSHMI Embroidery! Located in the heart of Ballari, we bring decades of traditional embroidery craftsmanship combined with modern design sensibilities. Every stitch tells a story, and every design reflects our commitment to excellence and attention to detail.",
    expertise_title: "Our Expertise",
    custom: "Custom Embroidery",
    custom_desc: "Personalized designs tailored to your unique vision and requirements",
    bridal: "Bridal Couture",
    bridal_desc: "Exquisite bridal embroidery that makes your special day unforgettable",
    traditional: "Traditional Patterns",
    traditional_desc: "Authentic Indian embroidery patterns passed down through generations",
    quality_title: "Why Choose Us",
    quality_1: "Decades of Experience",
    quality_1_desc: "Mastery in traditional and contemporary embroidery techniques",
    quality_2: "Quality Craftsmanship",
    quality_2_desc: "Every piece is crafted with precision and care",
    quality_3: "Customer Satisfaction",
    quality_3_desc: "Your vision is our priority, and we work closely with you",
    visit: "Visit Our Studio"
  },
  kn: {
    title: "ಪ್ರಸನ್ನ ಲಕ್ಷ್ಮಿ ಬಗ್ಗೆ",
    subtitle: "ಮಾಸ್ಟರ್ ಟೈಲರ್ ಮತ್ತು ಧಾಗೆ ಕಲಾವಿದೆ",
    story_title: "ನಮ್ಮ ಕಥೆ",
    story_text: "ಪ್ರಸನ್ನ ಲಕ್ಷ್ಮಿ ಧಾಗೆ ಕೆಲಸಕ್ಕೆ ಸ್ವಾಗತ! ಬಳ್ಳಾರಿಯ ಹೃದಯಭಾಗದಲ್ಲಿ ನೆಲೆಸಿದ್ದೇವೆ, ನಾವು ದಶಕಗಳ ಸಾಂಪ್ರದಾಯಿಕ ಧಾಗೆ ಶಿಲ್ಪಕಲೆಯನ್ನು ಆಧುನಿಕ ವಿನ್ಯಾಸ ಸಂವೇದನೆಗಳೊಂದಿಗೆ ಸಂಯೋಜಿಸುತ್ತೇವೆ. ಪ್ರತಿಯೊಂದು ಹೊಲಿಗೆ ಒಂದು ಕಥೆಯನ್ನು ಹೇಳುತ್ತದೆ.",
    expertise_title: "ನಮ್ಮ ಪರಿಣತಿ",
    custom: "ಕಸ್ಟಮ್ ಧಾಗೆ ಕೆಲಸ",
    custom_desc: "ನಿಮ್ಮ ವಿಶಿಷ್ಟ ದೃಷ್ಟಿ ಮತ್ತು ಅವಶ್ಯಕತೆಗಳಿಗೆ ಅನುಗುಣವಾಗಿ ವಿನ್ಯಾಸಗಳು",
    bridal: "ವಧು ಉಡುಗೆ",
    bridal_desc: "ನಿಮ್ಮ ವಿಶೇಷ ದಿನವನ್ನು ಮರೆಯಲಾಗದಂತೆ ಮಾಡುವ ಸುಂದರ ವಧು ಧಾಗೆ ಕೆಲಸ",
    traditional: "ಸಾಂಪ್ರದಾಯಿಕ ನಮೂನೆಗಳು",
    traditional_desc: "ತಲೆಮಾರುಗಳಿಂದ ವರ್ಗಾವಣೆಯಾದ ಪ್ರಾಮಾಣಿಕ ಭಾರತೀಯ ಧಾಗೆ ನಮೂನೆಗಳು",
    quality_title: "ನಮ್ಮನ್ನು ಏಕೆ ಆಯ್ಕೆ ಮಾಡಬೇಕು",
    quality_1: "ದಶಕಗಳ ಅನುಭವ",
    quality_1_desc: "ಸಾಂಪ್ರದಾಯಿಕ ಮತ್ತು ಸಮಕಾಲೀನ ಧಾಗೆ ತಂತ್ರಗಳಲ್ಲಿ ಪರಿಣತಿ",
    quality_2: "ಗುಣಮಟ್ಟದ ಕಾರಿಗರಿಕೆ",
    quality_2_desc: "ಪ್ರತಿಯೊಂದು ತುಣುಕು ನಿಖರತೆ ಮತ್ತು ಕಾಳಜಿಯಿಂದ ರಚಿಸಲಾಗಿದೆ",
    quality_3: "ಗ್ರಾಹಕ ತೃಪ್ತಿ",
    quality_3_desc: "ನಿಮ್ಮ ದೃಷ್ಟಿ ನಮ್ಮ ಆದ್ಯತೆ, ಮತ್ತು ನಾವು ನಿಮ್ಮೊಂದಿಗೆ ನಿಕಟವಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತೇವೆ",
    visit: "ನಮ್ಮ ಸ್ಟುಡಿಯೊಗೆ ಭೇಟಿ ನೀಡಿ"
  },
  te: {
    title: "ప్రసన్న లక్ష్మి గురించి",
    subtitle: "మాస్టర్ టైలర్ & ఎంబ్రాయిడరీ ఆర్టిస్ట్",
    story_title: "మా కథ",
    story_text: "ప్రసన్న లక్ష్మి ఎంబ్రాయిడరీకి స్వాగతం! బల్లారి నడిబొడ్డున ఉన్న మేము, దశాబ్దాల సాంప్రదాయ ఎంబ్రాయిడరీ శిల్పకళను ఆధునిక డిజైన్ భావనలతో కలుపుతాము. ప్రతి కుట్టు ఒక కథ చెబుతుంది.",
    expertise_title: "మా నైపుణ్యం",
    custom: "కస్టమ్ ఎంబ్రాయిడరీ",
    custom_desc: "మీ ప్రత్యేక దృష్టి మరియు అవసరాలకు అనుగుణంగా డిజైన్లు",
    bridal: "పెళ్ళి కొలెక్షన్",
    bridal_desc: "మీ ప్రత్యేక రోజును మరువలేనిదిగా చేసే అద్భుతమైన పెళ్ళి ఎంబ్రాయిడరీ",
    traditional: "సాంప్రదాయ నమూనాలు",
    traditional_desc: "తరాలుగా వచ్చిన అసలైన భారతీయ ఎంబ్రాయిడరీ నమూనాలు",
    quality_title: "మమ్మల్ని ఎందుకు ఎంచుకోవాలి",
    quality_1: "దశాబ్దాల అనుభవం",
    quality_1_desc: "సాంప్రదాయ మరియు సమకాలీన ఎంబ్రాయిడరీ పద్ధతులలో నైపుణ్యం",
    quality_2: "నాణ్యమైన నైపుణ్యం",
    quality_2_desc: "ప్రతి ముక్క ఖచ్చితత్వం మరియు శ్రద్ధతో రూపొందించబడింది",
    quality_3: "కస్టమర్ సంతృప్తి",
    quality_3_desc: "మీ దృష్టి మా ప్రాధాన్యత, మరియు మేము మీతో సన్నిహితంగా పని చేస్తాము",
    visit: "మా స్టూడియోను సందర్శించండి"
  }
};

function About() {
  const [language, setLanguage] = useState('en');
  const t = translations[language];

  return (
    <div className="min-h-screen" data-testid="about-page">
      <Navbar language={language} onLanguageChange={setLanguage} />
      
      <div className="pt-24 px-4 pb-16">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4 gold-text" data-testid="about-title">
              {t.title}
            </h1>
            <p className="text-xl text-gray-400" data-testid="about-subtitle">
              {t.subtitle}
            </p>
          </div>
          
          <div className="mb-16">
            <img
              src="https://images.unsplash.com/photo-1687422808289-e721259c9eb4"
              alt="Prasanna Lakshmi Tailor"
              className="w-full h-64 sm:h-96 object-cover rounded-xl mb-8"
              data-testid="about-hero-image"
            />
            
            <h2 className="text-3xl font-bold mb-4 gold-text" data-testid="story-title">
              {t.story_title}
            </h2>
            <p className="text-lg text-gray-300 leading-relaxed" data-testid="story-text">
              {t.story_text}
            </p>
          </div>
          
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center gold-text" data-testid="expertise-title">
              {t.expertise_title}
            </h2>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-[#121212] p-6 rounded-xl border border-white/5 text-center" data-testid="expertise-card-custom">
                <Scissors className="w-12 h-12 gold-text mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">{t.custom}</h3>
                <p className="text-gray-400">{t.custom_desc}</p>
              </div>
              
              <div className="bg-[#121212] p-6 rounded-xl border border-white/5 text-center" data-testid="expertise-card-bridal">
                <Heart className="w-12 h-12 gold-text mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">{t.bridal}</h3>
                <p className="text-gray-400">{t.bridal_desc}</p>
              </div>
              
              <div className="bg-[#121212] p-6 rounded-xl border border-white/5 text-center" data-testid="expertise-card-traditional">
                <Sparkles className="w-12 h-12 gold-text mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">{t.traditional}</h3>
                <p className="text-gray-400">{t.traditional_desc}</p>
              </div>
            </div>
          </div>
          
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-8 text-center gold-text" data-testid="quality-title">
              {t.quality_title}
            </h2>
            
            <div className="space-y-6">
              <div className="bg-[#121212] p-6 rounded-xl border border-white/5" data-testid="quality-card-1">
                <h3 className="text-xl font-bold mb-2 gold-text">{t.quality_1}</h3>
                <p className="text-gray-400">{t.quality_1_desc}</p>
              </div>
              
              <div className="bg-[#121212] p-6 rounded-xl border border-white/5" data-testid="quality-card-2">
                <h3 className="text-xl font-bold mb-2 gold-text">{t.quality_2}</h3>
                <p className="text-gray-400">{t.quality_2_desc}</p>
              </div>
              
              <div className="bg-[#121212] p-6 rounded-xl border border-white/5" data-testid="quality-card-3">
                <h3 className="text-xl font-bold mb-2 gold-text">{t.quality_3}</h3>
                <p className="text-gray-400">{t.quality_3_desc}</p>
              </div>
            </div>
          </div>
          
          <div className="text-center">
            <a
              href="https://wa.me/919676193479"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-block"
              data-testid="visit-studio-button"
            >
              {t.visit}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
