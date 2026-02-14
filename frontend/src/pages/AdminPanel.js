import React, { useState, useEffect } from 'react';
import { Upload, Plus, Trash2, Edit2 } from 'lucide-react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

function AdminPanel() {
  const [language, setLanguage] = useState('en');
  const [designs, setDesigns] = useState([]);
  const [categories, setCategories] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [editingDesign, setEditingDesign] = useState(null);

  useEffect(() => {
    fetchDesigns();
    fetchCategories();
  }, []);

  const fetchDesigns = async () => {
    try {
      const response = await axios.get(`${BACKEND_URL}/api/designs`);
      setDesigns(response.data);
    } catch (error) {
      toast.error('Failed to fetch designs');
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${BACKEND_URL}/api/categories`);
      setCategories(response.data.categories);
    } catch (error) {
      console.error('Failed to fetch categories:', error);
    }
  };

  const handleBulkUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    setUploading(true);
    const formData = new FormData();
    files.forEach((file) => formData.append('files', file));

    try {
      await axios.post(`${BACKEND_URL}/api/designs/bulk`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        withCredentials: true
      });
      toast.success(`Successfully uploaded ${files.length} designs!`);
      fetchDesigns();
    } catch (error) {
      toast.error('Bulk upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (designId) => {
    if (!window.confirm('Are you sure you want to delete this design?')) return;

    try {
      await axios.delete(`${BACKEND_URL}/api/designs/${designId}`, {
        withCredentials: true
      });
      toast.success('Design deleted successfully');
      fetchDesigns();
    } catch (error) {
      toast.error('Failed to delete design');
    }
  };

  const handleTogglePopular = async (design) => {
    try {
      await axios.put(
        `${BACKEND_URL}/api/designs/${design.design_id}`,
        {
          ...design,
          is_popular: !design.is_popular,
          image_base64: ''
        },
        { withCredentials: true }
      );
      toast.success('Design updated successfully');
      fetchDesigns();
    } catch (error) {
      toast.error('Failed to update design');
    }
  };

  const handleToggleNew = async (design) => {
    try {
      await axios.put(
        `${BACKEND_URL}/api/designs/${design.design_id}`,
        {
          ...design,
          is_new: !design.is_new,
          image_base64: ''
        },
        { withCredentials: true }
      );
      toast.success('Design updated successfully');
      fetchDesigns();
    } catch (error) {
      toast.error('Failed to update design');
    }
  };

  return (
    <div className="min-h-screen" data-testid="admin-panel">
      <Navbar language={language} onLanguageChange={setLanguage} />
      
      <div className="pt-24 px-4 pb-16">
        <div className="container mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold text-center mb-8 gold-text" data-testid="admin-title">
            Admin Panel
          </h1>
          
          <div className="mb-8 bg-[#121212] p-6 rounded-xl border border-white/5">
            <h2 className="text-2xl font-bold mb-4" data-testid="bulk-upload-title">
              <Upload className="inline mr-2" size={24} />
              Bulk Upload Designs
            </h2>
            <p className="text-gray-400 mb-4">
              Upload multiple design images at once (up to 100 images)
            </p>
            
            <label
              htmlFor="bulk-upload"
              className="btn-primary cursor-pointer inline-flex items-center gap-2"
              data-testid="bulk-upload-button"
            >
              <Plus size={20} />
              {uploading ? 'Uploading...' : 'Select Images'}
            </label>
            <input
              id="bulk-upload"
              type="file"
              multiple
              accept="image/*"
              onChange={handleBulkUpload}
              disabled={uploading}
              className="hidden"
              data-testid="bulk-upload-input"
            />
          </div>
          
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4" data-testid="manage-designs-title">
              Manage Designs ({designs.length})
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" data-testid="admin-designs-grid">
              {designs.map((design) => (
                <div
                  key={design.design_id}
                  className="card-design"
                  data-testid={`admin-design-card-${design.design_id}`}
                >
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={design.image_url}
                      alt={design.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-lg mb-2">{design.name}</h3>
                    <p className="text-gray-400 text-sm mb-3">{design.category}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-3">
                      <button
                        onClick={() => handleTogglePopular(design)}
                        className={`text-xs px-2 py-1 rounded ${
                          design.is_popular ? 'bg-[#D4AF37] text-black' : 'bg-gray-700'
                        }`}
                        data-testid={`toggle-popular-${design.design_id}`}
                      >
                        {design.is_popular ? 'Popular ✓' : 'Mark Popular'}
                      </button>
                      
                      <button
                        onClick={() => handleToggleNew(design)}
                        className={`text-xs px-2 py-1 rounded ${
                          design.is_new ? 'bg-green-500 text-white' : 'bg-gray-700'
                        }`}
                        data-testid={`toggle-new-${design.design_id}`}
                      >
                        {design.is_new ? 'New ✓' : 'Mark New'}
                      </button>
                    </div>
                    
                    <button
                      onClick={() => handleDelete(design.design_id)}
                      className="btn-secondary w-full flex items-center justify-center gap-2"
                      data-testid={`delete-design-${design.design_id}`}
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminPanel;
