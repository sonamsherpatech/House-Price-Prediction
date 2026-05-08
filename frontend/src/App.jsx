import React, { useState } from 'react';
import axios from 'axios';
import { 
  Home, 
  Bed, 
  Bath, 
  Layers, 
  Map, 
  Wifi, 
  Car, 
  Waves, 
  ShieldCheck, 
  Wind, 
  Trees, 
  Utensils, 
  Sparkles,
  Search,
  CheckCircle2,
  Lock,
  Zap,
  Coffee,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const API_URL = "https://house-price-prediction-k53d.onrender.com" || 'http://localhost:8000';

const AMENITY_GROUPS = {
  Essential: [
    { id: 'Parking', label: 'Parking', icon: <Car size={16} /> },
    { id: 'Drinking Water', label: 'Drinking Water', icon: <Waves size={16} /> },
    { id: 'Internet', label: 'Internet', icon: <Wifi size={16} /> },
    { id: 'Modular Kitchen', label: 'Modular Kitchen', icon: <Utensils size={16} /> },
    { id: 'Drainage', label: 'Drainage', icon: <CheckCircle2 size={16} /> },
  ],
  Safety: [
    { id: 'Earthquake Resistant', label: 'Earthquake Resistant', icon: <ShieldCheck size={16} /> },
    { id: 'CCTV', label: 'CCTV', icon: <Lock size={16} /> },
    { id: 'Security Staff', label: 'Security Staff', icon: <Lock size={16} /> },
    { id: 'Fencing', label: 'Fencing', icon: <ShieldCheck size={16} /> },
  ],
  Luxury: [
    { id: 'Garden', label: 'Garden', icon: <Trees size={16} /> },
    { id: 'Swimming Pool', label: 'Swimming Pool', icon: <Waves size={16} /> },
    { id: 'Gym', label: 'Gym', icon: <Zap size={16} /> },
    { id: 'Jacuzzi', label: 'Jacuzzi', icon: <Sparkles size={16} /> },
    { id: 'Balcony', label: 'Balcony', icon: <Wind size={16} /> },
  ],
  Utilities: [
    { id: 'Power Backup', label: 'Power Backup', icon: <Zap size={16} /> },
    { id: 'Water Tank', label: 'Water Tank', icon: <Waves size={16} /> },
    { id: 'Maintenance', label: 'Maintenance', icon: <CheckCircle2 size={16} /> },
    { id: 'Solar', label: 'Solar Water', icon: <Zap size={16} /> },
  ]
};

function App() {
  const [activeTab, setActiveTab] = useState('property');
  const [activeAmenityGroup, setActiveAmenityGroup] = useState('Essential');
  const [formData, setFormData] = useState({
    land_sqft: 1500,
    bedroom: 3,
    bathroom: 2,
    floor: 2.5,
    road_width: 13,
    selected_amenities: []
  });

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: parseFloat(value) || 0
    }));
  };

  const toggleAmenity = (id) => {
    setFormData(prev => {
      const selected = prev.selected_amenities.includes(id)
        ? prev.selected_amenities.filter(a => a !== id)
        : [...prev.selected_amenities, id];
      return { ...prev, selected_amenities: selected };
    });
  };

  const predictPrice = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.post(`${API_URL}/predict`, formData);
      setPrediction(response.data);
    } catch (err) {
      setError("Failed to connect to the prediction API. Make sure the backend is running.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'property', label: 'Property Info', icon: <Info size={18} /> },
    { id: 'rooms', label: 'Rooms & Layout', icon: <Home size={18} /> },
    { id: 'amenities', label: 'Amenities', icon: <Sparkles size={18} /> },
  ];

  return (
    <div className="app-container">
      <div className="container">
        <header className="hero-section">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="badge">AI Powered Real Estate</div>
            <h1>Nepal House Valuation</h1>
            <p>Get instant, data-driven price estimates for properties across Nepal using our advanced machine learning model.</p>
            <div className="hero-stats">
              <span><b>70+</b> Features</span>
              <span><b>95%</b> Accuracy</span>
              <span><b>Instant</b> Results</span>
            </div>
          </motion.div>
        </header>

        <div className="main-grid">
          {/* Input Section */}
          <motion.div 
            className="card"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {/* Tabs Navigation */}
            <div className="tabs-nav">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="tab-content">
              <AnimatePresence mode="wait">
                {activeTab === 'property' && (
                  <motion.div
                    key="property"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h3 className="section-title">Structural Specifications</h3>
                    <div className="input-group">
                      <label><Map size={14} /> Land Area (Sq. Ft)</label>
                      <input 
                        type="number" name="land_sqft" 
                        value={formData.land_sqft} onChange={handleInputChange}
                        placeholder="e.g. 1500"
                      />
                    </div>
                    <div className="input-group">
                      <label><Layers size={14} /> Road Width (Feet)</label>
                      <input 
                        type="number" name="road_width" 
                        value={formData.road_width} onChange={handleInputChange}
                        placeholder="e.g. 13"
                      />
                    </div>
                    <div className="input-group">
                      <label><Layers size={14} /> Total Floors</label>
                      <input 
                        type="number" name="floor" step="0.5"
                        value={formData.floor} onChange={handleInputChange}
                      />
                    </div>
                  </motion.div>
                )}

                {activeTab === 'rooms' && (
                  <motion.div
                    key="rooms"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h3 className="section-title">Room Configuration</h3>
                    <div className="input-group">
                      <label><Bed size={14} /> Number of Bedrooms</label>
                      <input 
                        type="number" name="bedroom" 
                        value={formData.bedroom} onChange={handleInputChange}
                      />
                    </div>
                    <div className="input-group">
                      <label><Bath size={14} /> Number of Bathrooms</label>
                      <input 
                        type="number" name="bathroom" 
                        value={formData.bathroom} onChange={handleInputChange}
                      />
                    </div>
                  </motion.div>
                )}

                {activeTab === 'amenities' && (
                  <motion.div
                    key="amenities"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h3 className="section-title">Select Amenities</h3>
                    
                    {/* Amenity Sub-Tabs */}
                    <div className="sub-tabs">
                      {Object.keys(AMENITY_GROUPS).map(group => (
                        <button
                          key={group}
                          className={`sub-tab-btn ${activeAmenityGroup === group ? 'active' : ''}`}
                          onClick={() => setActiveAmenityGroup(group)}
                        >
                          {group}
                        </button>
                      ))}
                    </div>

                    <div className="amenities-grid">
                      {AMENITY_GROUPS[activeAmenityGroup].map(amenity => (
                        <div 
                          key={amenity.id}
                          className={`amenity-chip ${formData.selected_amenities.includes(amenity.id) ? 'selected' : ''}`}
                          onClick={() => toggleAmenity(amenity.id)}
                        >
                          {amenity.icon}
                          {amenity.label}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button 
              className="predict-btn" 
              onClick={predictPrice}
              disabled={loading}
            >
              {loading ? (
                <><div className="loading-spinner"></div> Analyzing Market...</>
              ) : (
                <><Search size={20} /> Calculate Valuation</>
              )}
            </button>
            
            {error && <p className="error-text">{error}</p>}
          </motion.div>

          {/* Result Section */}
          <motion.div 
            className="card result-card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3>Market Valuation</h3>
            
            <AnimatePresence mode="wait">
              {prediction ? (
                <motion.div 
                  key="result"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="price-display"
                >
                  <span className="price-label">Estimated Property Value</span>
                  <span className="price-value">{prediction.formatted_price}</span>
                  <p className="price-subtext">Based on current market trends.</p>
                </motion.div>
              ) : (
                <motion.div 
                  key="placeholder"
                  className="placeholder-view"
                >
                  <Home size={48} />
                  <p>Configure property details to see the estimated market price.</p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="summary-section">
              <h4>Valuation Summary</h4>
              <div className="stats-grid">
                <div className="stat-item">
                  <div className="stat-label">Land Size</div>
                  <div className="stat-value">{formData.land_sqft} sq. ft</div>
                </div>
                <div className="stat-item">
                  <div className="stat-label">Config</div>
                  <div className="stat-value">{formData.bedroom}B / {formData.bathroom}B</div>
                </div>
                <div className="stat-item">
                  <div className="stat-label">Access</div>
                  <div className="stat-value">{formData.road_width} ft</div>
                </div>
                <div className="stat-item">
                  <div className="stat-label">Features</div>
                  <div className="stat-value">{formData.selected_amenities.length} items</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default App;
