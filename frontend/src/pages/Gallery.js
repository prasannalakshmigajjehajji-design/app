import React, { useState, useEffect } from 'react';
import { Search, Filter, X } from 'lucide-react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import DesignModal from '../components/DesignModal';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const translations = {
  en: {
    title: "Design Gallery",
    search: "Search designs...",
    all: "All",
    filter: "Filter by Category",
    priceFilter: "Filter by Price",
    loading: "Loading designs...",
    no_designs: "No designs found",
    new: "NEW",
    popular: "POPULAR",
    allPrices: "All Prices"
  },
  hi: {
    title: "डिज़ाइन गैलरी",
    search: "डिज़ाइन खोजें...",
    all: "सभी",
    filter: "श्रेणी द्वारा फ़िल्टर करें",
    priceFilter: "कीमत द्वारा फ़िल्टर करें",
    loading: "लोड हो रहा है...",
    no_designs: "कोई डिज़ाइन नहीं मिला",
    new: "नया",
    popular: "लोकप्रिय",
    allPrices: "सभी कीमतें"
  },
  kn: {
    title: "ವಿನ್ಯಾಸ ಗ್ಯಾಲರಿ",
    search: "ವಿನ್ಯಾಸಗಳನ್ನು ಹುಡುಕಿ...",
    all: "ಎಲ್ಲಾ",
    filter: "ವರ್ಗದಿಂದ ಶೋಧಿಸಿ",
    priceFilter: "ಬೆಲೆಯಿಂದ ಶೋಧಿಸಿ",
    loading: "ಲೋಡ್ ಆಗುತ್ತಿದೆ...",
    no_designs: "ಆಕರ್ಷಕಗಳು ಸಿಗಲಿಲ್ಲ",
    new: "ಹೊಸದು",
    popular: "ಪ್ರಮುಖ",
    allPrices: "ಎಲ್ಲಾ ಬೆಲೆಗಳು"
  },
  te: {
    title: "డిజైన్ గ్యాలరీ",
    search: "డిజైన్లను వెతుకు...",
    all: "అన్నీ",
    filter: "వర్గం ద్వారా వడపోయండి",
    priceFilter: "ధర ద్వారా వడపోయండి",
    loading: "లోడ్ అవుతుంది...",
    no_designs: "డిజైన్లు కనపడలేదు",
    new: "కొత్తది",
    popular: "ప్రముఖమైనది",
    allPrices: "అన్ని ధరలు"
  }
};
  te: {
    title: "డిజైన్ గ్యాలరీ",
    search: "డిజైన్లను వెతుకు...",
    all: "అన్నీ",
    filter: "వర్గం ద్వారా వడపోయండి",
    loading: "లోడ్ అవుతుంది...",
    no_designs: "డిజైన్లు కనపడలేదు",
    new: "కొత్తది",
    popular: "ప్రముఖమైనది"
  }
};

function Gallery() {
  const [language, setLanguage] = useState('en');
  const [designs, setDesigns] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedPriceRange, setSelectedPriceRange] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedDesign, setSelectedDesign] = useState(null);
  const t = translations[language];

  useEffect(() => {
    fetchCategories();
    fetchDesigns();
  }, []);

  useEffect(() => {
    fetchDesigns();
  }, [selectedCategory, selectedPriceRange, searchTerm]);

  const fetchCategories = async () => {
    try {
      // Fetch all unique categories from designs
      const response = await axios.get(`${BACKEND_URL}/api/designs`);
      const allDesigns = response.data;
      
      // Get unique categories
      const uniqueCategories = [...new Set(allDesigns.map(d => d.category))];
      
      // Create category objects
      const dynamicCategories = uniqueCategories.map(cat => ({
        id: cat,
        name: cat.charAt(0).toUpperCase() + cat.slice(1).replace(/_/g, ' '),
        name_hi: cat.charAt(0).toUpperCase() + cat.slice(1).replace(/_/g, ' '),
        name_kn: cat.charAt(0).toUpperCase() + cat.slice(1).replace(/_/g, ' '),
        name_te: cat.charAt(0).toUpperCase() + cat.slice(1).replace(/_/g, ' ')
      }));
      
      setCategories(dynamicCategories);
    } catch (error) {
      console.error('Failed to fetch categories:', error);
      // Fallback to default categories from API
      try {
        const response = await axios.get(`${BACKEND_URL}/api/categories`);
        setCategories(response.data.categories);
      } catch (err) {
        console.error('Failed to fetch fallback categories:', err);
      }
    }
  };

  const fetchDesigns = async () => {
    setLoading(true);
    try {
      const params = {};
      if (selectedCategory) params.category = selectedCategory;
      if (searchTerm) params.search = searchTerm;
      
      const response = await axios.get(`${BACKEND_URL}/api/designs`, { params });
      let filteredDesigns = response.data;
      
      // Filter by price range on frontend
      if (selectedPriceRange) {
        const [min, max] = selectedPriceRange.split('-').map(Number);
        filteredDesigns = filteredDesigns.filter(design => {
          const price = parseInt(design.total_amount) || 0;
          if (max) {
            return price >= min && price <= max;
          } else {
            return price >= min;
          }
        });
      }
      
      setDesigns(filteredDesigns);
    } catch (error) {
      console.error('Failed to fetch designs:', error);
    } finally {
      setLoading(false);
    }
  };

  const getCategoryName = (category) => {
    const cat = categories.find(c => c.id === selectedCategory);
    if (!cat) return category;
    return language === 'kn' ? cat.name_kn : language === 'te' ? cat.name_te : cat.name;
  };

  return (
    <div className="min-h-screen" data-testid="gallery-page">
      <Navbar language={language} onLanguageChange={setLanguage} />
      
      <div className="pt-24 px-4 pb-16">
        <div className="container mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold text-center mb-8 gold-text" data-testid="gallery-title">
            {t.title}
          </h1>
          
          <div className="mb-8 space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative" data-testid="search-container">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder={t.search}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input w-full pl-12"
                  data-testid="search-input"
                />
              </div>
            </div>
            
            <div>
              <div className="text-sm text-gray-400 mb-2">{t.filter}</div>
              <div className="flex gap-2 overflow-x-auto pb-2" data-testid="category-filters">
                <button
                  onClick={() => setSelectedCategory('')}
                  className={`px-4 py-2 rounded-full whitespace-nowrap ${
                    selectedCategory === '' ? 'btn-primary' : 'btn-secondary'
                  }`}
                  data-testid="category-all"
                >
                  {t.all}
                </button>
                
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-4 py-2 rounded-full whitespace-nowrap ${
                      selectedCategory === cat.id ? 'btn-primary' : 'btn-secondary'
                    }`}
                    data-testid={`category-${cat.id}`}
                  >
                    {language === 'hi' ? cat.name_hi : language === 'kn' ? cat.name_kn : language === 'te' ? cat.name_te : cat.name}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <div className="text-sm text-gray-400 mb-2">{t.priceFilter}</div>
              <div className="flex gap-2 overflow-x-auto pb-2" data-testid="price-filters">
                <button
                  onClick={() => setSelectedPriceRange('')}
                  className={`px-4 py-2 rounded-full whitespace-nowrap ${
                    selectedPriceRange === '' ? 'btn-primary' : 'btn-secondary'
                  }`}
                >
                  {t.allPrices}
                </button>
                <button
                  onClick={() => setSelectedPriceRange('500-1000')}
                  className={`px-4 py-2 rounded-full whitespace-nowrap ${
                    selectedPriceRange === '500-1000' ? 'btn-primary' : 'btn-secondary'
                  }`}
                >
                  ₹500-₹1000
                </button>
                <button
                  onClick={() => setSelectedPriceRange('1000-2000')}
                  className={`px-4 py-2 rounded-full whitespace-nowrap ${
                    selectedPriceRange === '1000-2000' ? 'btn-primary' : 'btn-secondary'
                  }`}
                >
                  ₹1000-₹2000
                </button>
                <button
                  onClick={() => setSelectedPriceRange('2000-5000')}
                  className={`px-4 py-2 rounded-full whitespace-nowrap ${
                    selectedPriceRange === '2000-5000' ? 'btn-primary' : 'btn-secondary'
                  }`}
                >
                  ₹2000-₹5000
                </button>
                <button
                  onClick={() => setSelectedPriceRange('5000-10000')}
                  className={`px-4 py-2 rounded-full whitespace-nowrap ${
                    selectedPriceRange === '5000-10000' ? 'btn-primary' : 'btn-secondary'
                  }`}
                >
                  ₹5000-₹10000
                </button>
                <button
                  onClick={() => setSelectedPriceRange('10000-999999')}
                  className={`px-4 py-2 rounded-full whitespace-nowrap ${
                    selectedPriceRange === '10000-999999' ? 'btn-primary' : 'btn-secondary'
                  }`}
                >
                  ₹10000+
                </button>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-20" data-testid="loading-spinner">
              <div className="loading-spinner"></div>
            </div>
          ) : designs.length === 0 ? (
            <div className="text-center py-20" data-testid="no-designs">
              <p className="text-xl text-gray-400">{t.no_designs}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" data-testid="designs-grid">
              {designs.map((design) => (
                <div
                  key={design.design_id}
                  className="card-design cursor-pointer"
                  onClick={() => setSelectedDesign(design)}
                  data-testid={`design-card-${design.design_id}`}
                >
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={design.image_url}
                      alt={design.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    {design.is_new && (
                      <span className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded" data-testid="badge-new">
                        {t.new}
                      </span>
                    )}
                    {design.is_popular && (
                      <span className="absolute top-2 left-2 bg-[#D4AF37] text-black text-xs px-2 py-1 rounded font-bold" data-testid="badge-popular">
                        {t.popular}
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-lg mb-1" data-testid="design-name">
                      {language === 'hi' && design.name_hi ? design.name_hi : language === 'kn' && design.name_kn ? design.name_kn : language === 'te' && design.name_te ? design.name_te : design.name}
                    </h3>
                    <p className="text-gray-400 text-sm mb-2">
                      {language === 'hi' && design.description_hi ? design.description_hi : language === 'kn' && design.description_kn ? design.description_kn : language === 'te' && design.description_te ? design.description_te : design.description}
                    </p>
                    
                    {design.total_amount && (
                      <div className="flex items-center justify-between pt-2 border-t border-white/10 mt-2">
                        <span className="text-sm text-gray-400">Total:</span>
                        <span className="font-bold text-xl gold-text">₹{design.total_amount}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {selectedDesign && (
        <DesignModal
          design={selectedDesign}
          language={language}
          onClose={() => setSelectedDesign(null)}
        />
      )}
    </div>
  );
}

export default Gallery;
