import React, { useState } from 'react';
import { X, Phone, ZoomIn, ZoomOut } from 'lucide-react';

const translations = {
  en: {
    stitch: "Stitch Type",
    price: "Estimated Price",
    time: "Estimated Time",
    designAmt: "Design Amount",
    stitchingAmt: "Stitching Amount",
    totalAmt: "Total Amount",
    whatsapp: "Share via WhatsApp",
    download: "Download Image",
    close: "Close",
    zoomIn: "Zoom In",
    zoomOut: "Zoom Out"
  },
  kn: {
    stitch: "ಹೊಲಿಗೆ ಪ್ರಕಾರ",
    price: "ಅಂದಾಜು ಬೆಲೆ",
    time: "ಅಂದಾಜು ಸಮಯ",
    designAmt: "ವಿನ್ಯಾಸ ಮೊತ್ತ",
    stitchingAmt: "ಹೊಲಿಗೆ ಮೊತ್ತ",
    totalAmt: "ಒಟ್ಟು ಮೊತ್ತ",
    whatsapp: "ವಾಟ್ಸಾಪ್ ಮೂಲಕ ಹಂಚಿ",
    download: "ಚಿತ್ರ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
    close: "ಮುಚ್ಚಿ",
    zoomIn: "ಜೂಮ್ ಇನ್",
    zoomOut: "ಜೂಮ್ ಔಟ್"
  },
  te: {
    stitch: "కుట్టు రకం",
    price: "అంచనా ధర",
    time: "అంచనా సమయం",
    designAmt: "డిజైన్ మొత్తం",
    stitchingAmt: "కుట్టు మొత్తం",
    totalAmt: "మొత్తం మొత్తం",
    whatsapp: "వాట్సాప్ ద్వారా షేర్ చేయండి",
    download: "చిత్రాన్ని డౌన్‌లోడ్ చేయండి",
    close: "మూసివేయి",
    zoomIn: "జూమ్ ఇన్",
    zoomOut: "జూమ్ ఔట్"
  },
  hi: {
    stitch: "सिलाई प्रकार",
    price: "अनुमानित कीमत",
    time: "अनुमानित समय",
    designAmt: "डिज़ाइन राशि",
    stitchingAmt: "सिलाई राशि",
    totalAmt: "कुल राशि",
    whatsapp: "व्हाट्सएप पर शेयर करें",
    download: "चित्र डाउनलोड करें",
    close: "बंद करें",
    zoomIn: "ज़ूम इन",
    zoomOut: "ज़ूम आउट"
  }
};

function DesignModal({ design, language, onClose }) {
  const [zoom, setZoom] = useState(1);
  const t = translations[language];
  
  const downloadImage = async () => {
    try {
      const response = await fetch(design.image_url);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${design.name.replace(/\s+/g, '_')}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download failed:', error);
    }
  };
  
  const handleWhatsAppShare = async () => {
    // First download the image
    await downloadImage();
    
    // Then open WhatsApp with ONLY the price
    const priceMessage = design.total_amount 
      ? `Total: ₹${design.total_amount}`
      : 'Design inquiry';
    
    const message = encodeURIComponent(priceMessage);
    
    // Small delay to ensure download starts
    setTimeout(() => {
      window.open(`https://wa.me/919676193479?text=${message}`, '_blank');
    }, 500);
  };

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.25, 3));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.25, 1));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80" onClick={onClose} data-testid="design-modal">
      <div className="bg-[#121212] rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 bg-[#121212] border-b border-white/10 p-4 flex justify-between items-center z-10">
          <h2 className="text-2xl font-bold" data-testid="modal-title">
            {language === 'kn' && design.name_kn ? design.name_kn : language === 'te' && design.name_te ? design.name_te : language === 'hi' && design.name_hi ? design.name_hi : design.name}
          </h2>
          <div className="flex items-center gap-2">
            <button onClick={handleZoomOut} disabled={zoom === 1} className="p-2 hover:bg-white/10 rounded" data-testid="zoom-out-button">
              <ZoomOut size={20} className={zoom === 1 ? 'text-gray-600' : 'text-white'} />
            </button>
            <span className="text-sm text-gray-400">{Math.round(zoom * 100)}%</span>
            <button onClick={handleZoomIn} disabled={zoom === 3} className="p-2 hover:bg-white/10 rounded" data-testid="zoom-in-button">
              <ZoomIn size={20} className={zoom === 3 ? 'text-gray-600' : 'text-white'} />
            </button>
            <button onClick={onClose} className="text-gray-400 hover:text-white ml-2" data-testid="modal-close-button">
              <X size={24} />
            </button>
          </div>
        </div>
        
        <div className="p-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="overflow-auto" style={{maxHeight: '500px'}}>
              <img
                src={design.image_url}
                alt={design.name}
                className="w-full rounded-lg transition-transform duration-300"
                style={{transform: `scale(${zoom})`}}
                data-testid="modal-design-image"
              />
            </div>
            
            <div>
              <div className="mb-6">
                <p className="text-gray-300 mb-4" data-testid="modal-description">
                  {language === 'kn' && design.description_kn ? design.description_kn : language === 'te' && design.description_te ? design.description_te : language === 'hi' && design.description_hi ? design.description_hi : design.description}
                </p>
                
                {design.design_amount && (
                  <div className="mb-4 p-4 bg-[#1c1c1c] rounded-lg border border-[#D4AF37]">
                    <div className="text-sm gold-text mb-3 font-semibold">💰 Pricing:</div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Design:</span>
                        <span className="font-bold text-xl gold-text" data-testid="modal-design-amount">₹{design.design_amount}</span>
                      </div>
                      {design.stitching_amount && (
                        <div className="flex justify-between items-center">
                          <span className="text-gray-300">Stitching:</span>
                          <span className="font-bold text-xl gold-text" data-testid="modal-stitching-amount">₹{design.stitching_amount}</span>
                        </div>
                      )}
                      {design.total_amount && (
                        <>
                          <div className="border-t border-white/20 my-2"></div>
                          <div className="flex justify-between items-center">
                            <span className="font-semibold text-white">Total:</span>
                            <span className="font-bold text-2xl gold-text" data-testid="modal-total-amount">₹{design.total_amount}</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                )}
                
                {design.stitch_type && (
                  <div className="mb-3">
                    <span className="text-gray-400">Stitch Type:</span>
                    <span className="ml-2 font-semibold" data-testid="modal-stitch-type">{design.stitch_type}</span>
                  </div>
                )}
                
                {!design.design_amount && !design.stitching_amount && !design.total_amount && (
                  <div className="mb-4 p-4 bg-[#1c1c1c] rounded-lg border border-white/10 text-center">
                    <div className="text-sm text-gray-400">Contact us for pricing</div>
                  </div>
                )}
              </div>
              
              <button onClick={handleWhatsAppShare} className="btn-whatsapp w-full justify-center" data-testid="modal-whatsapp-button">
                <Phone size={20} />
                {t.whatsapp}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DesignModal;
