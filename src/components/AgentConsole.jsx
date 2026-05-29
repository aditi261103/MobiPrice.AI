import React, { useEffect, useRef } from 'react';
import { Terminal, Shield, Eye, Compass, BarChart, Server } from 'lucide-react';

export default function AgentConsole({ logs, isScanning, activeAgent, progress }) {
  const terminalEndRef = useRef(null);

  // Auto-scroll terminal to bottom when logs update
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  // Define nodes for diagram
  const nodes = [
    { id: 'SearchAgent', label: 'Search', icon: Compass },
    { id: 'Scrapers', label: 'Scrapers', icon: Eye },
    { id: 'ValidationAgent', label: 'Validate', icon: Shield },
    { id: 'AnalystAgent', label: 'Analyze', icon: BarChart }
  ];

  // Helper to determine node state
  const getNodeState = (nodeId) => {
    if (!isScanning) return 'completed';
    
    const currentIndex = nodes.findIndex(n => n.id === nodeId);
    let activeIndex = 0;
    
    if (activeAgent.includes('Search')) activeIndex = 0;
    else if (activeAgent.includes('Scraper')) activeIndex = 1;
    else if (activeAgent.includes('Validation')) activeIndex = 2;
    else if (activeAgent.includes('Analyst')) activeIndex = 3;
    
    if (nodeId === 'Scrapers' && activeAgent.includes('Scraper')) return 'active';
    if (nodeId === activeAgent) return 'active';
    
    const nodeIndex = nodes.findIndex(n => n.id === nodeId);
    if (nodeIndex < activeIndex) return 'completed';
    
    return 'idle';
  };

  const getFormatTime = () => {
    const d = new Date();
    return d.toTimeString().split(' ')[0] + '.' + String(d.getMilliseconds()).padStart(3, '0');
  };

  return (
    <div className="glass-panel console-container">
      {/* Visual node flow diagram */}
      <div className="agent-diagram">
        <div className="diagram-nodes">
          {nodes.map((node) => {
            const Icon = node.icon;
            const state = getNodeState(node.id);
            return (
              <div 
                key={node.id} 
                className={`diagram-node ${state === 'active' ? 'active' : ''} ${state === 'completed' ? 'completed' : ''}`}
              >
                <Icon size={18} />
                <span className="node-label">{node.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="console-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Terminal size={18} className="text-gradient" />
          <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>Orchestrator Terminal</h3>
        </div>
        
        {/* Blinking agent indicator list */}
        <div className="agent-badge-list">
          <div className={`agent-badge ${isScanning && activeAgent.includes('Search') ? 'active' : ''}`}>
            <span className="pulse-dot"></span>
            Search
          </div>
          <div className={`agent-badge ${isScanning && activeAgent.includes('Scraper') ? 'active' : ''}`}>
            <span className="pulse-dot"></span>
            Scrapers
          </div>
          <div className={`agent-badge ${isScanning && activeAgent.includes('Validation') ? 'active' : ''}`}>
            <span className="pulse-dot"></span>
            Verify
          </div>
        </div>
      </div>

      {/* Terminal logs list */}
      <div className="console-body">
        {logs.length === 0 ? (
          <div style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: '4rem' }}>
            <Server size={32} style={{ marginBottom: '1rem', opacity: 0.5 }} />
            <p>Awaiting search query to spawn crawler agents...</p>
          </div>
        ) : (
          logs.map((log, idx) => (
            <div key={idx} className={`console-line ${log.type}`}>
              <span className="timestamp">[{log.time || getFormatTime()}]</span>
              <span className="agent-tag">[{log.agent}]:</span>
              <span>{log.message}</span>
            </div>
          ))
        )}
        <div ref={terminalEndRef} />
      </div>
    </div>
  );
}
