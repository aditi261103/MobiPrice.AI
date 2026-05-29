import React, { useState } from 'react';
import { Search, Cpu, ArrowRightLeft, Sparkles, AlertCircle } from 'lucide-react';
import { getPhoneData, generateAgentLogs, REGIONS } from './utils/engine';
import AgentConsole from './components/AgentConsole';
import PriceDashboard from './components/PriceDashboard';
import CompareSection from './components/CompareSection';
import ClientPitch from './components/ClientPitch';

export default function App() {
  const [currentView, setCurrentView] = useState('dashboard'); // dashboard | compare
  const [selectedRegion, setSelectedRegion] = useState('US-CA');
  const [searchQuery, setSearchQuery] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [logs, setLogs] = useState([]);
  const [activeAgent, setActiveAgent] = useState('');
  const [activePhone, setActivePhone] = useState(null);


  const handleSearch = (e) => {
    if (e) e.preventDefault();
    if (!searchQuery.trim()) return;

    // 1. Reset state & get data
    setIsScanning(true);
    setLogs([]);
    setActiveAgent('SearchAgent');
    setActivePhone(null);

    const phoneData = getPhoneData(searchQuery);

    // 2. Generate simulated scraper logs
    const cleanup = generateAgentLogs(phoneData.name, (log) => {
      // Inline text replacements for realistic prices
      let message = log.message;
      if (message.includes('$X_AMZN')) {
        message = message.replace('$X_AMZN', `$${phoneData.vendors.amazon.basePrice}`);
      }
      if (message.includes('$X_BB')) {
        message = message.replace('$X_BB', `$${phoneData.vendors.bestbuy.basePrice}`);
      }
      if (message.includes('$X_WM')) {
        message = message.replace('$X_WM', `$${phoneData.vendors.walmart.basePrice}`);
      }
      if (message.includes('$X_EBAY')) {
        message = message.replace('$X_EBAY', `$${phoneData.vendors.ebay.basePrice}`);
      }

      const formattedLog = {
        ...log,
        message,
        time: new Date().toTimeString().split(' ')[0] + '.' + String(new Date().getMilliseconds()).padStart(3, '0')
      };

      setLogs((prev) => [...prev, formattedLog]);

      // Set current active agent tag for highlighting
      setActiveAgent(log.agent);

      // Check if this is the final success step
      if (log.type === 'success') {
        setIsScanning(false);
        setActivePhone(phoneData);
      }
    });
  };

  const handleQuickTagClick = (tag) => {
    setSearchQuery(tag);
    // Directly run search after state updates
    setTimeout(() => {
      const phoneData = getPhoneData(tag);
      setIsScanning(true);
      setLogs([]);
      setActiveAgent('SearchAgent');
      setActivePhone(null);

      generateAgentLogs(phoneData.name, (log) => {
        let message = log.message;
        if (message.includes('$X_AMZN')) message = message.replace('$X_AMZN', `$${phoneData.vendors.amazon.basePrice}`);
        if (message.includes('$X_BB')) message = message.replace('$X_BB', `$${phoneData.vendors.bestbuy.basePrice}`);
        if (message.includes('$X_WM')) message = message.replace('$X_WM', `$${phoneData.vendors.walmart.basePrice}`);
        if (message.includes('$X_EBAY')) message = message.replace('$X_EBAY', `$${phoneData.vendors.ebay.basePrice}`);

        const formattedLog = {
          ...log,
          message,
          time: new Date().toTimeString().split(' ')[0] + '.' + String(new Date().getMilliseconds()).padStart(3, '0')
        };
        setLogs((prev) => [...prev, formattedLog]);
        setActiveAgent(log.agent);
        if (log.type === 'success') {
          setIsScanning(false);
          setActivePhone(phoneData);
        }
      });
    }, 50);
  };

  return (
    <div className="app-container">
      {/* Header Panel */}
      <header className="header">
        <div className="logo-container">
          <div className="logo-icon">
            <Cpu size={22} color="#fff" />
          </div>
          <span className="logo-text text-gradient">MobiPrice.AI</span>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          {/* Location / Currency Selector */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <label htmlFor="region-select" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>State / Region:</label>
            <select 
              id="region-select"
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              style={{
                background: 'var(--bg-secondary)',
                border: '1px solid var(--glass-border)',
                padding: '0.4rem 0.6rem',
                borderRadius: '8px',
                fontSize: '0.8rem',
                color: 'var(--text-primary)',
                cursor: 'pointer',
                outline: 'none'
              }}
            >
              {Object.entries(REGIONS).map(([key, val]) => (
                <option key={key} value={key}>{val.label}</option>
              ))}
            </select>
          </div>

          <nav className="nav-links">
            <button 
              className={`nav-btn ${currentView === 'dashboard' ? 'active' : ''}`}
              onClick={() => setCurrentView('dashboard')}
            >
              Dashboard
            </button>
            <button 
              className={`nav-btn ${currentView === 'compare' ? 'active' : ''}`}
              onClick={() => setCurrentView('compare')}
            >
              Compare Models
            </button>
            <button 
              className={`nav-btn ${currentView === 'pitch' ? 'active' : ''}`}
              onClick={() => setCurrentView('pitch')}
            >
              Client Showcase & API
            </button>
          </nav>
        </div>
      </header>

      {/* Main Search Panel */}
      {currentView === 'dashboard' && (
        <>
          <section className="hero-section">
            <h1 className="hero-title">
              Agentic Price Crawling for <span className="text-gradient">Mobile Products</span>
            </h1>
            <p className="hero-subtitle">
              Deploy autonomous AI scraper agents to crawl Amazon, Best Buy, Walmart, Apple, and eBay in real-time, normalising specifications to deliver accurate price metrics.
            </p>

            <div className="search-box-wrapper">
              <form onSubmit={handleSearch}>
                <Search className="search-icon-left" size={20} />
                <input 
                  type="text" 
                  className="search-input" 
                  placeholder="Enter any phone (e.g. iPhone 15 Pro Max, Samsung Galaxy S24, Pixel 8...)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  disabled={isScanning}
                />
                <button type="submit" className="search-btn" disabled={isScanning}>
                  {isScanning ? 'Scraping...' : 'Deploy Agents'}
                </button>
              </form>
            </div>

            <div className="quick-tags">
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', alignSelf: 'center' }}>Popular:</span>
              <button className="tag-btn" onClick={() => handleQuickTagClick('iPhone 15 Pro Max')} disabled={isScanning}>
                iPhone 15 Pro Max
              </button>
              <button className="tag-btn" onClick={() => handleQuickTagClick('Samsung Galaxy S24 Ultra')} disabled={isScanning}>
                Galaxy S24 Ultra
              </button>
              <button className="tag-btn" onClick={() => handleQuickTagClick('Google Pixel 8 Pro')} disabled={isScanning}>
                Pixel 8 Pro
              </button>
              <button className="tag-btn" onClick={() => handleQuickTagClick('OnePlus 12')} disabled={isScanning}>
                OnePlus 12
              </button>
            </div>
          </section>

          {/* Console / Dashboards Split */}
          {(logs.length > 0) && (
            <div className="dashboard-grid">
              {/* Left Side: Agent console logs */}
              <AgentConsole 
                logs={logs} 
                isScanning={isScanning} 
                activeAgent={activeAgent} 
              />

              {/* Right Side: Scan details or Dashboard results */}
              <div>
                {isScanning && (
                  <div className="glass-panel scanning-state">
                    <div className="scanning-spinner"></div>
                    <div className="scanning-text">
                      <h3>Scraper Agents Crawling DOMs...</h3>
                      <p>Evaluating listing authenticity and extracting prices.</p>
                    </div>
                  </div>
                )}
                {!isScanning && activePhone && (
                  <PriceDashboard phone={activePhone} region={selectedRegion} />
                )}
              </div>
            </div>
          )}

          {logs.length === 0 && (
            <div className="glass-panel empty-state">
              <div className="empty-state-icon">
                <Search size={40} />
              </div>
              <h3 className="empty-state-title">No active crawler sessions</h3>
              <p className="empty-state-text">
                Enter a product name above and deploy AI agents to aggregate prices across the web.
              </p>
            </div>
          )}
        </>
      )}

      {/* Side-by-side spec comparison panel */}
      {currentView === 'compare' && (
        <CompareSection region={selectedRegion} />
      )}

      {/* Enterprise client showcase / sandbox */}
      {currentView === 'pitch' && (
        <ClientPitch />
      )}

    </div>
  );
}
