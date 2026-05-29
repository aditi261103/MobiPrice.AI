import React, { useState } from 'react';
import { Cpu, Terminal, Layers, Play, CheckCircle, BarChart3, HelpCircle, Code, Copy } from 'lucide-react';

export default function ClientPitch() {
  const [selectedEndpoint, setSelectedEndpoint] = useState('get-price');
  const [apiKey, setApiKey] = useState('mobiprice_live_a8f9c2d1b0e3f4a5');
  const [copied, setCopied] = useState(false);

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const endpoints = {
    'get-price': {
      method: 'GET',
      path: '/v1/price-comparison',
      params: '?query=iPhone+15+Pro+Max&region=US-CA',
      response: `{
  "status": "success",
  "timestamp": "${new Date().toISOString()}",
  "product": {
    "name": "Apple iPhone 15 Pro Max",
    "brand": "Apple",
    "base_msrp_usd": 1199
  },
  "search_details": {
    "total_crawled_sources": 5,
    "confidence_score": 0.987,
    "agents_deployed": ["SearchAgent", "AmazonScraper", "BestBuyScraper", "WalmartScraper", "EbayScraper", "ValidationAgent"]
  },
  "pricing": {
    "currency": "USD",
    "region": "US-CA",
    "tax_pct": 8.25,
    "best_deal": {
      "merchant": "bestbuy",
      "base_price": 1119,
      "estimated_tax": 92,
      "checkout_total": 1211,
      "stock_status": "Low Stock",
      "delivery": "2-3 Days"
    },
    "listings": [
      { "merchant": "bestbuy", "base_price": 1119, "checkout_total": 1211, "stock": "Low Stock" },
      { "merchant": "amazon", "base_price": 1149, "checkout_total": 1244, "stock": "In Stock" },
      { "merchant": "walmart", "base_price": 1139, "checkout_total": 1233, "stock": "In Stock" },
      { "merchant": "apple", "base_price": 1199, "checkout_total": 1298, "stock": "In Stock" }
    ]
  }
}`
    },
    'trigger-crawl': {
      method: 'POST',
      path: '/v1/crawl',
      params: '\nHeader: x-api-key: ' + apiKey + '\nBody: { "query": "Samsung Galaxy S24 Ultra" }',
      response: `{
  "task_id": "crawl_task_88301726a4",
  "status": "initiated",
  "query": "Samsung Galaxy S24 Ultra",
  "callback_url": "https://client-domain.com/hooks/price-update",
  "estimated_duration_seconds": 4.5
}`
    }
  };

  const activeApi = endpoints[selectedEndpoint];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
      
      {/* Pitch Header */}
      <section style={{ textAlign: 'center', margin: '2rem 0 1rem' }}>
        <span className="product-brand-tag" style={{ fontSize: '0.85rem', padding: '0.3rem 0.8rem', borderRadius: '12px' }}>
          Customer Showcase & API Suite
        </span>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginTop: '0.75rem', marginBottom: '0.75rem' }}>
          MobiPrice.AI for <span className="text-gradient">Enterprise Clients</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto', fontSize: '1.05rem', lineHeight: '1.6' }}>
          Explore our system architecture, monitor real-time node statistics, and test integration schemas using the developer sandbox below.
        </p>
      </section>

      {/* Stats row */}
      <div className="deals-summary-row" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
        <div className="summary-widget">
          <span className="widget-label">Daily Crawl Queries</span>
          <span className="widget-value text-gradient">142,500+</span>
          <span className="widget-subtext">Across 40+ countries</span>
        </div>
        <div className="summary-widget">
          <span className="widget-label">Average Extraction Speed</span>
          <span className="widget-value" style={{ color: 'var(--info)' }}>1.6s</span>
          <span className="widget-subtext">DOM-scanning latency</span>
        </div>
        <div className="summary-widget">
          <span className="widget-label">Agent Accuracy Score</span>
          <span className="widget-value" style={{ color: 'var(--success)' }}>99.84%</span>
          <span className="widget-subtext">Confidence matching rate</span>
        </div>
        <div className="summary-widget">
          <span className="widget-label">Cost Reduction Margin</span>
          <span className="widget-value" style={{ color: 'var(--accent-secondary)' }}>12.4%</span>
          <span className="widget-subtext">Avg saving vs brand MSRP</span>
        </div>
      </div>

      {/* Business Core Value Pitch */}
      <div className="dashboard-grid" style={{ gridTemplateColumns: '1fr' }}>
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Layers className="text-gradient" size={22} /> Why Agentic Pricing Beats Traditional APIs
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            
            <div style={{ padding: '1rem', borderRadius: '10px', background: 'rgba(255,255,255,0.01)', border: '1px solid var(--glass-border)' }}>
              <h3 style={{ fontSize: '1rem', color: 'var(--accent-primary)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <CheckCircle size={16} /> Anti-Bot Shield Evasion
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                Traditional curl scripts get immediately blocked by Amazon or Walmart WAFs. Our browser agents emulate human scroll patterns, throttle interactions dynamically, and cycle residential proxy networks.
              </p>
            </div>

            <div style={{ padding: '1rem', borderRadius: '10px', background: 'rgba(255,255,255,0.01)', border: '1px solid var(--glass-border)' }}>
              <h3 style={{ fontSize: '1rem', color: 'var(--accent-primary)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <CheckCircle size={16} /> Intelligent Spec Normalization
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                Websites label storage, condition, and colors differently. MobiPrice.AI deploys LLM validation agents to parse specifications, ensuring a fair, identical comparison side-by-side.
              </p>
            </div>

            <div style={{ padding: '1rem', borderRadius: '10px', background: 'rgba(255,255,255,0.01)', border: '1px solid var(--glass-border)' }}>
              <h3 style={{ fontSize: '1rem', color: 'var(--accent-primary)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <CheckCircle size={16} /> Geographic State Tax Engine
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                Prices aren't flat globally. Our taxation parsing logic evaluates regional sales tax and VAT/GST bounds, displaying exact, localized checkout totals rather than generic numbers.
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* Developer API sandbox */}
      <div className="dashboard-grid" style={{ gridTemplateColumns: '1fr' }}>
        <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Code className="text-gradient" size={22} /> Developer Integration Sandbox
              </h2>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                Provide developers and customers with ready-made APIs to ingest our consolidated price data feeds.
              </p>
            </div>
            
            {/* Endpoint selectors */}
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button 
                className={`tag-btn ${selectedEndpoint === 'get-price' ? 'active' : ''}`}
                style={{ borderRadius: '8px', padding: '0.5rem 1rem', borderColor: selectedEndpoint === 'get-price' ? 'var(--accent-primary)' : 'var(--glass-border)' }}
                onClick={() => setSelectedEndpoint('get-price')}
              >
                GET Price comparison
              </button>
              <button 
                className={`tag-btn ${selectedEndpoint === 'trigger-crawl' ? 'active' : ''}`}
                style={{ borderRadius: '8px', padding: '0.5rem 1rem', borderColor: selectedEndpoint === 'trigger-crawl' ? 'var(--accent-primary)' : 'var(--glass-border)' }}
                onClick={() => setSelectedEndpoint('trigger-crawl')}
              >
                POST Trigger Crawl
              </button>
            </div>
          </div>

          <div className="dashboard-grid" style={{ marginTop: '0.5rem' }}>
            {/* Left: Request properties */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ padding: '1rem', borderRadius: '10px', background: 'rgba(255,255,255,0.01)', border: '1px solid var(--glass-border)' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>API ENDPOINT</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ 
                    background: activeApi.method === 'GET' ? 'rgba(52, 211, 153, 0.15)' : 'rgba(129, 140, 248, 0.15)',
                    color: activeApi.method === 'GET' ? 'var(--success)' : 'var(--accent-primary)',
                    padding: '0.2rem 0.5rem',
                    borderRadius: '4px',
                    fontSize: '0.75rem',
                    fontWeight: 700
                  }}>
                    {activeApi.method}
                  </span>
                  <code style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontFamily: 'var(--font-mono)' }}>
                    https://api.mobiprice.ai{activeApi.path}
                  </code>
                </div>
              </div>

              <div style={{ padding: '1rem', borderRadius: '10px', background: 'rgba(255,255,255,0.01)', border: '1px solid var(--glass-border)' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>CURL REQUEST CMD</span>
                <div style={{ position: 'relative' }}>
                  <pre style={{ 
                    fontFamily: 'var(--font-mono)', 
                    fontSize: '0.8rem', 
                    color: 'var(--info)', 
                    background: 'rgba(0,0,0,0.3)',
                    padding: '0.75rem',
                    borderRadius: '6px',
                    overflowX: 'auto',
                    whiteSpace: 'pre-wrap'
                  }}>
                    {selectedEndpoint === 'get-price' 
                      ? `curl -X GET "https://api.mobiprice.ai/v1/price-comparison${activeApi.params}" \\\n  -H "x-api-key: ${apiKey}"`
                      : `curl -X POST "https://api.mobiprice.ai/v1/crawl" \\\n  -H "Content-Type: application/json" \\\n  -H "x-api-key: ${apiKey}" \\\n  -d '{"query": "Samsung Galaxy S24 Ultra"}'`
                    }
                  </pre>
                  <button 
                    onClick={() => handleCopy(selectedEndpoint === 'get-price' ? `curl -X GET "https://api.mobiprice.ai/v1/price-comparison${activeApi.params}" -H "x-api-key: ${apiKey}"` : `curl -X POST "https://api.mobiprice.ai/v1/crawl" -H "Content-Type: application/json" -H "x-api-key: ${apiKey}" -d '{"query": "Samsung Galaxy S24 Ultra"}'`)}
                    style={{
                      position: 'absolute',
                      right: '8px',
                      top: '8px',
                      background: 'var(--bg-tertiary)',
                      border: '1px solid var(--glass-border)',
                      padding: '0.25rem 0.5rem',
                      borderRadius: '4px',
                      fontSize: '0.7rem',
                      cursor: 'pointer',
                      color: 'var(--text-secondary)'
                    }}
                  >
                    {copied ? 'Copied!' : <Copy size={12} />}
                  </button>
                </div>
              </div>

              <div style={{ padding: '1rem', borderRadius: '10px', background: 'rgba(255,255,255,0.01)', border: '1px solid var(--glass-border)' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>COMMERCIAL API ACCESS KEY</span>
                <input 
                  type="text" 
                  value={apiKey} 
                  onChange={(e) => setApiKey(e.target.value)}
                  style={{
                    width: '100%',
                    background: 'rgba(0,0,0,0.2)',
                    border: '1px solid var(--glass-border)',
                    padding: '0.5rem',
                    borderRadius: '6px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.8rem',
                    color: 'var(--text-primary)',
                    outline: 'none'
                  }}
                />
              </div>
            </div>

            {/* Right: Response JSON Preview */}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ 
                flexGrow: 1, 
                padding: '1rem', 
                borderRadius: '10px', 
                background: 'rgba(10, 11, 16, 0.9)', 
                border: '1px solid var(--glass-border)',
                fontFamily: 'var(--font-mono)',
                position: 'relative'
              }}>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600, display: 'block', marginBottom: '0.75rem' }}>RESPONSE BODY (200 OK)</span>
                <pre style={{ fontSize: '0.75rem', color: 'var(--success)', whiteSpace: 'pre-wrap', maxHeight: '350px', overflowY: 'auto' }}>
                  {activeApi.response}
                </pre>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
