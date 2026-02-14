import React, { useState } from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import Navbar from '../components/Navbar';
import axios from 'axios';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const translations = {
  en: {
    title: "Contact Us",
    subtitle: "Get in touch with us for your embroidery needs",
    name: "Your Name",
    phone: "Phone Number",
    message: "Message",
    send: "Send Message",
    sending: "Sending...",
    location: "Our Location",
    address: "Ballari, Karnataka, India",
    whatsapp: "WhatsApp Us",
    success: "Message sent successfully! We'll contact you soon.",
    error: "Failed to send message. Please try again."
  },
  kn: {
    title: "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ",
    subtitle: "ನಿಮ್ಮ ಧಾಗೆ ಅಗತ್ಯಗಳಿಗಾಗಿ ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ",
    name: "ನಿಮ್ಮ ಹೆಸರು",
    phone: "ಫೋನ್ ಸಂಖ್ಯೆ",
    message: "ಸಂದೇಶ",
    send: "ಸಂದೇಶ ಕಳುಹಿಸಿ",
    sending: "ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...",
    location: "ನಮ್ಮ ಸ್ಥಳ",
    address: "ಬಳ್ಳಾರಿ, ಕರ್ನಾಟಕ, ಭಾರತ",
    whatsapp: "ವಾಟ್ಸಾಪ್ ಮಾಡಿ",
    success: "ಸಂದೇಶ ಯಶಸ್ವಿಯಾಗಿ ಕಳುಹಿಸಲಾಗಿದೆ! ನಾವು ಶೀಘ್ರದಲ್ಲೇ ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸುತ್ತೇವೆ.",
    error: "ಸಂದೇಶ ಕಳುಹಿಸಲು ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."
  },
  te: {
    title: "మమ్మల్ని సంప్రదించండి",
    subtitle: "మీ ఎంబ్రాయిడరీ అవసరాల కోసం మమ్మల్ని సంప్రదించండి",
    name: "మీ పేరు",
    phone: "ఫోన్ నంబర్",
    message: "సందేశం",
    send: "సందేశం పంపండి",
    sending: "పంపుతోంది...",
    location: "మా స్థానం",
    address: "బల్లారి, కర్నాటక, భారతదేశం",
    whatsapp: "వాట్సాప్ చేయండి",
    success: "సందేశం విజయవంతంగా పంపబడింది! మేము త్వరలో మిమ్మల్ని సంప్రదిస్తాము.",
    error: "సందేశం పంపడంలో విఫలమైంది. దయచేసి మళ్లీ ప్రయత్నించండి."
  }
};

function Contact() {
  const [language, setLanguage] = useState('en');
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [sending, setSending] = useState(false);
  const t = translations[language];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    
    try {
      await axios.post(`${BACKEND_URL}/api/contact`, {
        ...formData,
        language
      });
      toast.success(t.success);
      setFormData({ name: '', phone: '', message: '' });
    } catch (error) {
      toast.error(t.error);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen" data-testid="contact-page">
      <Navbar language={language} onLanguageChange={setLanguage} />
      
      <div className="pt-24 px-4 pb-16">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl sm:text-5xl font-bold text-center mb-4 gold-text" data-testid="contact-title">
            {t.title}
          </h1>
          <p className="text-center text-gray-400 mb-12" data-testid="contact-subtitle">
            {t.subtitle}
          </p>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <form onSubmit={handleSubmit} className="space-y-4" data-testid="contact-form">
                <div>
                  <label className="block mb-2 text-sm font-medium" htmlFor="name">
                    {t.name}
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="search-input w-full"
                    data-testid="contact-name-input"
                  />
                </div>
                
                <div>
                  <label className="block mb-2 text-sm font-medium" htmlFor="phone">
                    {t.phone}
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    className="search-input w-full"
                    data-testid="contact-phone-input"
                  />
                </div>
                
                <div>
                  <label className="block mb-2 text-sm font-medium" htmlFor="message">
                    {t.message}
                  </label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={5}
                    className="search-input w-full"
                    style={{ borderRadius: '1rem' }}
                    data-testid="contact-message-input"
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={sending}
                  className="btn-primary w-full"
                  data-testid="contact-submit-button"
                >
                  {sending ? t.sending : t.send}
                </button>
              </form>
            </div>
            
            <div className="space-y-6">
              <div className="bg-[#121212] p-6 rounded-xl border border-white/5" data-testid="contact-info-phone">
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 gold-text mt-1" />
                  <div>
                    <h3 className="font-bold mb-1">Phone</h3>
                    <a href="tel:+919676193479" className="text-gray-400 hover:text-gold">
                      +91 9676193479
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="bg-[#121212] p-6 rounded-xl border border-white/5" data-testid="contact-info-location">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 gold-text mt-1" />
                  <div>
                    <h3 className="font-bold mb-1">{t.location}</h3>
                    <p className="text-gray-400">{t.address}</p>
                  </div>
                </div>
              </div>
              
              <a
                href="https://wa.me/919676193479"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp w-full justify-center"
                data-testid="contact-whatsapp-button"
              >
                <Phone size={20} />
                {t.whatsapp}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
