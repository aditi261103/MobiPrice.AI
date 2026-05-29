import React, { useState } from 'react';
import { PREDEFINED_PHONES, getRegionPriceDetails } from '../utils/engine';
import { Sparkles, ArrowRightLeft } from 'lucide-react';

export default function CompareSection({ region }) {
  const [phoneAId, setPhoneAId] = useState(PREDEFINED_PHONES[0].id);
  const [phoneBId, setPhoneBId] = useState(PREDEFINED_PHONES[1].id);

  const phoneA = PREDEFINED_PHONES.find(p => p.id === phoneAId);
  const phoneB = PREDEFINED_PHONES.find(p => p.id === phoneBId);

  const getPriceRange = (phone) => {
    if (!phone) return '0';
    const prices = Object.values(phone.vendors).map(v => {
      const details = getRegionPriceDetails(v.basePrice, region);
      return details.final;
    }).filter(p => p > 0);
    
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    const details = getRegionPriceDetails(phone.vendors.official?.basePrice || phone.msrp, region);
    
    return min === max ? `${details.symbol}${min}` : `${details.symbol}${min} - ${details.symbol}${max}`;
  };

  const getMSRPLabel = (phone) => {
    if (!phone) return '';
    const details = getRegionPriceDetails(phone.msrp, region);
    return `${details.symbol}${details.final}`;
  };

  const generateComparisonInsight = () => {
    if (!phoneA || !phoneB) return '';
    const prA = Object.values(phoneA.vendors).map(v => getRegionPriceDetails(v.basePrice, region).final);
    const prB = Object.values(phoneB.vendors).map(v => getRegionPriceDetails(v.basePrice, region).final);
    const minA = Math.min(...prA);
    const minB = Math.min(...prB);
    
    const details = getRegionPriceDetails(100, region); // get symbol
    const diff = Math.abs(minA - minB);
    const cheaper = minA < minB ? phoneA.name : phoneB.name;
    const expensive = minA < minB ? phoneB.name : phoneA.name;

    return `In this region, the ${cheaper} represents a more affordable entry point, starting at approximately ${details.symbol}${diff} less than the ${expensive}. Feature-wise, if you value ${phoneA.specs.processor.includes('Apple') ? 'iOS ecosystem integration' : 'raw zoom camera power and high-refresh screens'}, focus on the ${phoneA.brand === 'Apple' ? 'iPhone' : phoneA.brand} options.`;
  };

  return (
    <div className="glass-panel compare-container" style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
        <ArrowRightLeft size={22} className="text-gradient" />
        <h2>Compare Mobile Products</h2>
      </div>
      
      {/* Dropdown selectors */}
      <div className="compare-selectors">
        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
            First Phone
          </label>
          <select 
            className="compare-dropdown" 
            value={phoneAId} 
            onChange={(e) => setPhoneAId(e.target.value)}
          >
            {PREDEFINED_PHONES.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
            Second Phone
          </label>
          <select 
            className="compare-dropdown" 
            value={phoneBId} 
            onChange={(e) => setPhoneBId(e.target.value)}
          >
            {PREDEFINED_PHONES.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Comparison Grid Table */}
      <div className="compare-table-wrapper">
        <table className="compare-table">
          <thead>
            <tr>
              <th>Spec Category</th>
              <th>{phoneA?.name}</th>
              <th>{phoneB?.name}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="spec-title-col">Image</td>
              <td className="phone-col">
                <img src={phoneA?.image} alt={phoneA?.name} style={{ width: '80px', height: '80px', borderRadius: '8px', objectFit: 'cover' }} />
              </td>
              <td className="phone-col">
                <img src={phoneB?.image} alt={phoneB?.name} style={{ width: '80px', height: '80px', borderRadius: '8px', objectFit: 'cover' }} />
              </td>
            </tr>
            <tr>
              <td className="spec-title-col">Brand</td>
              <td className="phone-col" style={{ fontWeight: 600 }}>{phoneA?.brand}</td>
              <td className="phone-col" style={{ fontWeight: 600 }}>{phoneB?.brand}</td>
            </tr>
            <tr>
              <td className="spec-title-col">Aggregated Price Range</td>
              <td className="phone-col">
                <span className="price-range-pill">{getPriceRange(phoneA)}</span>
              </td>
              <td className="phone-col">
                <span className="price-range-pill">{getPriceRange(phoneB)}</span>
              </td>
            </tr>
            <tr>
              <td className="spec-title-col">MSRP (with region tax)</td>
              <td className="phone-col">{getMSRPLabel(phoneA)}</td>
              <td className="phone-col">{getMSRPLabel(phoneB)}</td>
            </tr>
            <tr>
              <td className="spec-title-col">Processor</td>
              <td className="phone-col">{phoneA?.specs.processor}</td>
              <td className="phone-col">{phoneB?.specs.processor}</td>
            </tr>
            <tr>
              <td className="spec-title-col">Display Details</td>
              <td className="phone-col">{phoneA?.specs.display}</td>
              <td className="phone-col">{phoneB?.specs.display}</td>
            </tr>
            <tr>
              <td className="spec-title-col">Camera Setup</td>
              <td className="phone-col">{phoneA?.specs.camera}</td>
              <td className="phone-col">{phoneB?.specs.camera}</td>
            </tr>
            <tr>
              <td className="spec-title-col">Battery & Power</td>
              <td className="phone-col">{phoneA?.specs.battery}</td>
              <td className="phone-col">{phoneB?.specs.battery}</td>
            </tr>
            <tr>
              <td className="spec-title-col">Storage configurations</td>
              <td className="phone-col">{phoneA?.specs.storage}</td>
              <td className="phone-col">{phoneB?.specs.storage}</td>
            </tr>
            <tr>
              <td className="spec-title-col">System RAM</td>
              <td className="phone-col">{phoneA?.specs.ram}</td>
              <td className="phone-col">{phoneB?.specs.ram}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Comparison Insight Panel */}
      <div className="insights-card" style={{ marginTop: '1rem', background: 'rgba(192, 132, 252, 0.04)', borderColor: 'rgba(192, 132, 252, 0.15)' }}>
        <h4 className="insights-title" style={{ color: 'var(--accent-secondary)' }}>
          <Sparkles size={14} /> Side-by-Side Analysis
        </h4>
        <p className="insights-text">{generateComparisonInsight()}</p>
      </div>
    </div>
  );
}
