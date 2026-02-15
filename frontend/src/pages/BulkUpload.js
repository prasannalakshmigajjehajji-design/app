import React, { useState } from 'react';
import { Upload, FolderOpen } from 'lucide-react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const translations = {
  en: {
    title: 'Bulk Upload Designs',
    subtitle: 'Upload up to 1000+ images at once',
    category: 'Select Category',
    designAmount: 'Design Amount (₹)',
    stitchingAmount: 'Stitching Amount (₹)',
    totalAmount: 'Total Amount (₹)',
    selectFolder: 'Select Folder / Multiple Images',
    uploading: 'Uploading...',
    upload: 'Upload All Images',
    filesSelected: 'files selected',
    success: 'Successfully uploaded',
    designs: 'designs!'
  },
  hi: {
    title: 'बल्क अपलोड डिज़ाइन',
    subtitle: 'एक बार में 1000+ इमेज अपलोड करें',
    category: 'श्रेणी चुनें',
    designAmount: 'डिज़ाइन राशि (₹)',
    stitchingAmount: 'सिलाई राशि (₹)',
    totalAmount: 'कुल राशि (₹)',
    selectFolder: 'फ़ोल्डर / एकाधिक चित्र चुनें',
    uploading: 'अपलोड हो रहा है...',
    upload: 'सभी चित्र अपलोड करें',
    filesSelected: 'फाइलें चयनित',
    success: 'सफलतापूर्वक अपलोड किया गया',
    designs: 'डिजाइन!'
  },
  kn: {
    title: 'ಬಲ್ಕ್ ಅಪ್ಲೋಡ್ ವಿನ್ಯಾಸಗಳು',
    subtitle: 'ಒಂದೇ ಬಾರಿಗೆ 1000+ ಚಿತ್ರಗಳನ್ನು ಅಪ್ಲೋಡ್ ಮಾಡಿ',
    category: 'ವರ್ಗ ಆಯ್ಕೆಮಾಡಿ',
    designAmount: 'ವಿನ್ಯಾಸ ಮೊತ್ತ (₹)',
    stitchingAmount: 'ಹೊಲಿಗೆ ಮೊತ್ತ (₹)',
    totalAmount: 'ಒಟ್ಟು ಮೊತ್ತ (₹)',
    selectFolder: 'ಫೋಲ್ಡರ್ / ಬಹು ಚಿತ್ರಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    uploading: 'ಅಪ್ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
    upload: 'ಎಲ್ಲಾ ಚಿತ್ರಗಳನ್ನು ಅಪ್ಲೋಡ್ ಮಾಡಿ',
    filesSelected: 'ಫೈಲ್‌ಗಳು ಆಯ್ಕೆಯಾಗಿವೆ',
    success: 'ಯಶಸ್ವಿಯಾಗಿ ಅಪ್ಲೋಡ್ ಮಾಡಲಾಗಿದೆ',
    designs: 'ವಿನ್ಯಾಸಗಳು!'
  },
  te: {
    title: 'బల్క్ అప్‌లోడ్ డిజైన్లు',
    subtitle: 'ఒకేసారి 1000+ చిత్రాలను అప్‌లోడ్ చేయండి',
    category: 'వర్గం ఎంచుకోండి',
    designAmount: 'డిజైన్ మొత్తం (₹)',
    stitchingAmount: 'కుట్టు మొత్తం (₹)',
    totalAmount: 'మొత్తం మొత్తం (₹)',
    selectFolder: 'ఫోల్డర్ / బహుళ చిత్రాలను ఎంచుకోండి',
    uploading: 'అప్‌లోడ్ అవుతోంది...',
    upload: 'అన్ని చిత్రాలను అప్‌లోడ్ చేయండి',
    filesSelected: 'ఫైల్స్ ఎంచుకోబడ్డాయి',
    success: 'విజయవంతంగా అప్‌లోడ్ చేయబడింది',
    designs: 'డిజైన్లు!'
  }
};

const categories = [
  { id: 'neck', name: 'Neck Designs', name_hi: 'नेक डिज़ाइन', name_kn: 'ಕುತ್ತಿಗೆ ವಿನ್ಯಾಸಗಳು', name_te: 'నెక్ డిజైన్లు' },
  { id: 'border', name: 'Border Designs', name_hi: 'बॉर्डर डिज़ाइन', name_kn: 'ಗಡಿ ವಿನ್ಯಾಸಗಳು', name_te: 'బార్డర్ డిజైన్లు' },
  { id: 'saree', name: 'Saree Designs', name_hi: 'साड़ी डिज़ाइन', name_kn: 'ಸೀರೆ ವಿನ್ಯಾಸಗಳು', name_te: 'చీర డిజైన్లు' },
  { id: 'logo', name: 'Logo Designs', name_hi: 'लोगो डिज़ाइन', name_kn: 'ಲೋಗೋ ವಿನ್ಯಾಸಗಳು', name_te: 'లోగో డిజైన్లు' },
  { id: 'bridal', name: 'Bridal Designs', name_hi: 'दुल्हन डिज़ाइन', name_kn: 'ವಧು ವಿನ್ಯಾಸಗಳು', name_te: 'వధూవరుల డిజైన్లు' },
  { id: 'kids', name: 'Kids Designs', name_hi: 'बच्चों के डिज़ाइन', name_kn: 'ಮಕ್ಕಳ ವಿನ್ಯಾಸಗಳು', name_te: 'పిల్లల డిజైన్లు' }
];

function BulkUpload() {
  const [language, setLanguage] = useState('en');
  const [files, setFiles] = useState([]);
  const [category, setCategory] = useState('neck');
  const [customCategory, setCustomCategory] = useState('');
  const [showCustomCategory, setShowCustomCategory] = useState(false);
  const [designAmount, setDesignAmount] = useState('');
  const [stitchingAmount, setStitchingAmount] = useState('');
  const [totalAmount, setTotalAmount] = useState('');
  const [uploading, setUploading] = useState(false);
  const t = translations[language];

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles(selectedFiles);
  };

  const handleUpload = async () => {
    if (files.length === 0) {
      toast.error('Please select images to upload');
      return;
    }
    
    const finalCategory = showCustomCategory && customCategory ? customCategory : category;
    
    if (!finalCategory) {
      toast.error('Please select or enter a category');
      return;
    }

    setUploading(true);
    const formData = new FormData();
    
    files.forEach((file) => {
      formData.append('files', file);
    });
    
    formData.append('category', finalCategory);
    formData.append('design_amount', designAmount);
    formData.append('stitching_amount', stitchingAmount);
    formData.append('total_amount', totalAmount);

    try {
      const response = await axios.post(
        `${BACKEND_URL}/api/designs/bulk`,
        formData,
        {
          headers: { 'Content-Type': 'multipart/form-data' },
          withCredentials: true
        }
      );
      
      toast.success(`${t.success} ${files.length} ${t.designs}`);
      setFiles([]);
      setDesignAmount('');
      setStitchingAmount('');
      setTotalAmount('');
      setCustomCategory('');
      document.getElementById('file-input').value = '';
    } catch (error) {
      toast.error('Upload failed. Please try again.');
      console.error('Upload error:', error);
    } finally {
      setUploading(false);
    }
  };

  const getCategoryName = (cat) => {
    if (language === 'hi') return cat.name_hi;
    if (language === 'kn') return cat.name_kn;
    if (language === 'te') return cat.name_te;
    return cat.name;
  };

  return (
    <div className="min-h-screen" data-testid="bulk-upload-page">
      <Navbar language={language} onLanguageChange={setLanguage} />
      
      <div className="pt-24 px-4 pb-16">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl sm:text-5xl font-bold text-center mb-4 gold-text" data-testid="upload-title">
            {t.title}
          </h1>
          <p className="text-center text-gray-400 mb-12">
            {t.subtitle}
          </p>
          
          <div className="bg-[#121212] p-8 rounded-xl border border-white/5">
            <div className="space-y-6">
              <div>
                <label className="block mb-2 text-sm font-medium" htmlFor="category">
                  {t.category}
                </label>
                
                {!showCustomCategory ? (
                  <div className="space-y-2">
                    <select
                      id="category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="search-input w-full"
                      data-testid="category-select"
                    >
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id} style={{background: '#121212'}}>
                          {getCategoryName(cat)}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => setShowCustomCategory(true)}
                      className="text-sm gold-text hover:underline"
                    >
                      + Add Custom Category (e.g., Boat Neck, V Neck)
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <input
                      type="text"
                      value={customCategory}
                      onChange={(e) => setCustomCategory(e.target.value)}
                      placeholder="Enter custom category (e.g., Boat Neck)"
                      className="search-input w-full"
                      data-testid="custom-category-input"
                    />
                    <button
                      type="button"
                      onClick={() => setShowCustomCategory(false)}
                      className="text-sm text-gray-400 hover:underline"
                    >
                      ← Back to default categories
                    </button>
                  </div>
                )}
              </div>
              
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block mb-2 text-sm font-medium" htmlFor="design-amount">
                    {t.designAmount}
                  </label>
                  <input
                    id="design-amount"
                    type="text"
                    value={designAmount}
                    onChange={(e) => setDesignAmount(e.target.value)}
                    placeholder="500"
                    className="search-input w-full"
                    data-testid="design-amount-input"
                  />
                </div>
                
                <div>
                  <label className="block mb-2 text-sm font-medium" htmlFor="stitching-amount">
                    {t.stitchingAmount}
                  </label>
                  <input
                    id="stitching-amount"
                    type="text"
                    value={stitchingAmount}
                    onChange={(e) => setStitchingAmount(e.target.value)}
                    placeholder="300"
                    className="search-input w-full"
                    data-testid="stitching-amount-input"
                  />
                </div>
                
                <div>
                  <label className="block mb-2 text-sm font-medium" htmlFor="total-amount">
                    {t.totalAmount}
                  </label>
                  <input
                    id="total-amount"
                    type="text"
                    value={totalAmount}
                    onChange={(e) => setTotalAmount(e.target.value)}
                    placeholder="800"
                    className="search-input w-full"
                    data-testid="total-amount-input"
                  />
                </div>
              </div>
              
              <div>
                <label
                  htmlFor="file-input"
                  className="flex items-center justify-center gap-3 w-full p-8 border-2 border-dashed border-white/20 rounded-xl cursor-pointer hover:border-[#D4AF37] transition-colors"
                  data-testid="file-input-label"
                >
                  <FolderOpen size={32} className="gold-text" />
                  <div className="text-center">
                    <p className="text-lg font-semibold">{t.selectFolder}</p>
                    {files.length > 0 && (
                      <p className="text-sm text-gray-400 mt-2">
                        {files.length} {t.filesSelected}
                      </p>
                    )}
                  </div>
                </label>
                <input
                  id="file-input"
                  type="file"
                  multiple
                  webkitdirectory=""
                  directory=""
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                  data-testid="file-input"
                />
              </div>
              
              <button
                onClick={handleUpload}
                disabled={uploading || files.length === 0}
                className="btn-primary w-full flex items-center justify-center gap-3 py-4 text-lg"
                data-testid="upload-button"
              >
                <Upload size={24} />
                {uploading ? t.uploading : t.upload}
              </button>
            </div>
          </div>
          
          {files.length > 0 && (
            <div className="mt-8 bg-[#121212] p-6 rounded-xl border border-white/5">
              <h3 className="text-xl font-bold mb-4">Preview ({files.length} images)</h3>
              <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2 max-h-96 overflow-y-auto">
                {files.slice(0, 50).map((file, index) => (
                  <div key={index} className="aspect-square bg-[#1c1c1c] rounded overflow-hidden">
                    <img
                      src={URL.createObjectURL(file)}
                      alt={file.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              {files.length > 50 && (
                <p className="text-gray-400 text-sm mt-2">
                  +{files.length - 50} more images...
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default BulkUpload;
