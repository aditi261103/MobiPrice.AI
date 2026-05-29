import React, { useState } from 'react';
import { ExternalLink, Tag, Sparkles, AlertCircle, ShoppingCart } from 'lucide-react';
import HistoricalChart from './HistoricalChart';
import { getRegionPriceDetails } from '../utils/engine';

export default function PriceDashboard({ phone, region }) {
  const [activeTab, setActiveTab] = useState('offers'); // offers | specs | history

  if (!phone) return null;

  // Extract vendors list and convert prices for the selected region
  const vendorList = Object.entries(phone.vendors).map(([key, value]) => {
    const priceDetails = getRegionPriceDetails(value.basePrice, region);
    return {
      name: key,
      ...value,
      priceDetails
    };
  }).filter(v => v.basePrice > 0);

  // Sort by converted final checkout price
  const sortedVendors = [...vendorList].sort((a, b) => a.priceDetails.final - b.priceDetails.final);
  const bestDeal = sortedVendors[0];

  const msrpDetails = getRegionPriceDetails(phone.msrp, region);

  // Calculate discount percentage based on converted final price
  const maxSavings = msrpDetails.final - bestDeal.priceDetails.final;
  const savingsPct = Math.round((maxSavings / msrpDetails.final) * 100);

  // Generate automated AI narrative
  const generateNarrative = () => {
    const name = phone.name;
    const lowestStr = `${bestDeal.priceDetails.symbol}${bestDeal.priceDetails.final}`;
    const bestMerchant = bestDeal.name === 'official' ? 'Official Store' : bestDeal.name;
    const msrpStr = `${msrpDetails.symbol}${msrpDetails.final}`;

    if (maxSavings > 100 * msrpDetails.priceDetails?.rate || maxSavings > 100) {
      return `Outstanding price drop detected for this region! The ${name} is currently retailing for a checkout total of ${lowestStr} on ${bestMerchant.toUpperCase()}, saving you ${msrpDetails.symbol}${maxSavings} (${savingsPct}% off MSRP). This represents a highly competitive localized buying window.`;
    } else if (maxSavings > 30) {
      return `A stable localized discount window is active. You can secure the ${name} starting at ${lowestStr} from ${bestMerchant.toUpperCase()} (MSRP: ${msrpStr}). Stock levels are solid, making it a safe local purchase.`;
    } else {
      return `The ${name} is holding its value firmly in this region. The current lowest checkout offer is ${lowestStr} on ${bestMerchant.toUpperCase()}, representing minor savings of ${msrpDetails.symbol}${maxSavings}. Consider waiting for regional sales events if you want deeper savings.`;
    }
  };

  return (
    <div className="glass-panel" style={{ overflow: 'hidden' }}>
      {/* Product Hero Header */}
      <div className="product-hero-card">
        <img src={phone.image} alt={phone.name} className="product-img" />
        <div className="product-info">
          <span className="product-brand-tag">{phone.brand}</span>
          <h2 style={{ marginTop: '0.25rem' }}>{phone.name}</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            MSRP: <span style={{ textDecoration: 'line-through' }}>{msrpDetails.symbol}{msrpDetails.final}</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginLeft: '0.5rem' }}>
              ({msrpDetails.taxIncluded ? 'incl. Tax' : 'excl. Tax'})
            </span>
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="deals-summary-row">
        <div className="summary-widget">
          <span className="widget-label">Best Local Price</span>
          <span className="widget-value best">
            {bestDeal.priceDetails.symbol}{bestDeal.priceDetails.final}
          </span>
          <span className="widget-subtext">via {bestDeal.name === 'official' ? 'Official' : bestDeal.name.toUpperCase()}</span>
        </div>
        <div className="summary-widget">
          <span className="widget-label">Max Local Savings</span>
          <span className="widget-value" style={{ color: 'var(--accent-primary)' }}>
            {bestDeal.priceDetails.symbol}{maxSavings > 0 ? maxSavings : 0}
          </span>
          <span className="widget-subtext">{savingsPct > 0 ? `${savingsPct}% discount` : '0% discount'}</span>
        </div>
      </div>

      {/* Navigation tabs */}
      <div className="tabs-navigation">
        <button 
          className={`tab-nav-btn ${activeTab === 'offers' ? 'active' : ''}`}
          onClick={() => setActiveTab('offers')}
        >
          Compare Offers
        </button>
        <button 
          className={`tab-nav-btn ${activeTab === 'specs' ? 'active' : ''}`}
          onClick={() => setActiveTab('specs')}
        >
          Specifications
        </button>
        <button 
          className={`tab-nav-btn ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          Price History (90d)
        </button>
      </div>

      {/* Offers Tab */}
      {activeTab === 'offers' && (
        <div className="vendors-section">
          <h3 className="section-title">
            <Tag size={16} /> Retailer Price Lists ({msrpDetails.currency})
          </h3>
          <div className="vendor-list">
            {vendorList.map((vendor) => {
              const isBest = vendor.name === bestDeal.name;
              const isOutOfStock = vendor.stock.toLowerCase().includes('out of stock') || vendor.stock.toLowerCase().includes('unavailable');
              return (
                <div 
                  key={vendor.name} 
                  className={`vendor-row ${isBest ? 'is-best-deal' : ''}`}
                >
                  <div className="vendor-details">
                    <div className="vendor-logo">
                      {vendor.name === 'official' ? `${phone.brand} Store` : vendor.name}
                    </div>
                    <div className="vendor-meta">
                      <span className={`vendor-stock ${isOutOfStock ? 'out' : vendor.stock.toLowerCase().includes('low') ? 'low' : ''}`}>
                        {vendor.stock}
                      </span>
                      <span className="vendor-delivery">{vendor.delivery}</span>
                    </div>
                  </div>
                  <div className="vendor-pricing">
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                      <span className="vendor-price">{vendor.priceDetails.symbol}{vendor.priceDetails.final}</span>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        {vendor.priceDetails.taxIncluded 
                          ? `incl. ${vendor.priceDetails.symbol}${vendor.priceDetails.tax} Tax` 
                          : `+ ${vendor.priceDetails.symbol}${vendor.priceDetails.tax} est. tax`}
                      </span>
                    </div>
                    <a 
                      href={vendor.url} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="shop-btn"
                    >
                      {isBest ? (
                        <>
                          <ShoppingCart size={14} /> Buy Deal
                        </>
                      ) : (
                        <>
                          Visit Site <ExternalLink size={12} />
                        </>
                      )}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Specifications Tab */}
      {activeTab === 'specs' && (
        <div className="specs-grid">
          {Object.entries(phone.specs).map(([key, val]) => (
            <div key={key} className="spec-item">
              <div className="spec-name">{key}</div>
              <div className="spec-value">{val}</div>
            </div>
          ))}
        </div>
      )}

      {/* Historical chart Tab */}
      {activeTab === 'history' && (
        <div className="chart-card">
          <h3 className="section-title">90-Day Trend Chart ({msrpDetails.currency})</h3>
          <HistoricalChart 
            basePrice={bestDeal.priceDetails.final} 
            symbol={bestDeal.priceDetails.symbol} 
          />
        </div>
      )}

      {/* AI Price Insights Card */}
      <div className="insights-card">
        <h4 className="insights-title">
          <Sparkles size={14} /> AI Price Analyst recommendation
        </h4>
        <p className="insights-text">{generateNarrative()}</p>
      </div>
    </div>
  );
}
