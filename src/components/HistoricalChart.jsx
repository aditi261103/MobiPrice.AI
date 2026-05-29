import React, { useMemo } from 'react';
import { generatePriceHistory } from '../utils/engine';

export default function HistoricalChart({ basePrice, symbol = '$' }) {
  // Generate 90 days data
  const data = useMemo(() => generatePriceHistory(basePrice), [basePrice]);

  // Dimension coordinates for SVG
  const width = 500;
  const height = 180;
  const padding = { top: 15, right: 25, bottom: 25, left: 45 };

  // Calculate min & max prices to scale Y axis
  const prices = data.map(d => d.price);
  const maxPrice = Math.max(...prices) + 20;
  const minPrice = Math.min(...prices) - 20;
  const priceRange = maxPrice - minPrice;

  // Map data coordinates to SVG space
  const points = useMemo(() => {
    return data.map((d, index) => {
      const x = padding.left + (index / (data.length - 1)) * (width - padding.left - padding.right);
      const y = padding.top + (1 - (d.price - minPrice) / priceRange) * (height - padding.top - padding.bottom);
      return { x, y, price: d.price, date: d.date };
    });
  }, [data, minPrice, maxPrice, priceRange]);

  // Generate SVG path string
  const pathD = useMemo(() => {
    if (points.length === 0) return '';
    return points.reduce((acc, p, index) => {
      return index === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`;
    }, '');
  }, [points]);

  // Generate Area SVG path string
  const areaD = useMemo(() => {
    if (points.length === 0) return '';
    const startX = points[0].x;
    const endX = points[points.length - 1].x;
    const bottomY = height - padding.bottom;
    return `${pathD} L ${endX} ${bottomY} L ${startX} ${bottomY} Z`;
  }, [points, pathD]);

  // Generate Y axis label intervals
  const yTicks = 4;
  const yAxisTicks = Array.from({ length: yTicks }, (_, i) => {
    const val = Math.round(minPrice + (i / (yTicks - 1)) * priceRange);
    const y = padding.top + (1 - i / (yTicks - 1)) * (height - padding.top - padding.bottom);
    return { val, y };
  });

  return (
    <div className="chart-svg-container">
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" height="100%">
        <defs>
          {/* Neon stroke gradient */}
          <linearGradient id="chart-gradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#818cf8" />
            <stop offset="100%" stopColor="#c084fc" />
          </linearGradient>
          {/* Translucent area fill gradient */}
          <linearGradient id="chart-area-gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#818cf8" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#c084fc" stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {/* Horizontal grid lines */}
        {yAxisTicks.map((tick, index) => (
          <g key={index}>
            <line 
              x1={padding.left} 
              y1={tick.y} 
              x2={width - padding.right} 
              y2={tick.y} 
              className="chart-grid-line"
            />
            <text 
              x={padding.left - 10} 
              y={tick.y + 3} 
              textAnchor="end" 
              className="chart-text"
            >
              {symbol}{tick.val}
            </text>
          </g>
        ))}

        {/* X Axis Date labels (show every 2nd point) */}
        {points.map((p, index) => {
          if (index % 3 !== 0) return null;
          return (
            <text 
              key={index} 
              x={p.x} 
              y={height - 5} 
              textAnchor="middle" 
              className="chart-text"
            >
              {p.date}
            </text>
          );
        })}

        {/* Shaded Area underneath line */}
        <path d={areaD} className="chart-area-fill" />

        {/* Solid Line path */}
        <path d={pathD} className="chart-price-line" />

        {/* Active Dots on the graph */}
        {points.map((p, index) => (
          <circle 
            key={index} 
            cx={p.x} 
            cy={p.y} 
            r="4" 
            className="chart-data-point"
          >
            <title>{p.date}: {symbol}{p.price}</title>
          </circle>
        ))}
      </svg>
    </div>
  );
}
