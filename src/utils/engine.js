// Predefined mobile phone data
export const PREDEFINED_PHONES = [
  {
    id: 'iphone-15-pro-max',
    name: 'Apple iPhone 15 Pro Max',
    brand: 'Apple',
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    msrp: 1199,
    specs: {
      display: '6.7-inch Super Retina XDR OLED, 120Hz',
      processor: 'Apple A17 Pro (3nm)',
      camera: '48MP Main + 12MP Ultra Wide + 12MP 5x Telephoto',
      battery: '4441 mAh, 25W charging',
      storage: '256GB / 512GB / 1TB',
      ram: '8GB LPDDR5X',
      weight: '221g'
    },
    vendors: {
      apple: { basePrice: 1199, rating: 4.9, stock: 'In Stock', delivery: '1-2 Days', url: 'https://apple.com/shop/buy-iphone/iphone-15-pro' },
      amazon: { basePrice: 1149, rating: 4.6, stock: 'In Stock', delivery: 'Tomorrow (Prime)', url: 'https://amazon.com' },
      bestbuy: { basePrice: 1119, rating: 4.7, stock: 'Low Stock', delivery: '2-3 Days', url: 'https://bestbuy.com' },
      walmart: { basePrice: 1139, rating: 4.3, stock: 'In Stock', delivery: '3-4 Days', url: 'https://walmart.com' },
      ebay: { basePrice: 989, rating: 4.2, stock: '2 left (Refurbished - Excellent)', delivery: '4-5 Days', url: 'https://ebay.com' }
    }
  },
  {
    id: 'samsung-galaxy-s24-ultra',
    name: 'Samsung Galaxy S24 Ultra',
    brand: 'Samsung',
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    msrp: 1299,
    specs: {
      display: '6.8-inch Dynamic AMOLED 2X, 120Hz, Gorilla Armor',
      processor: 'Snapdragon 8 Gen 3 for Galaxy',
      camera: '200MP Main + 50MP + 12MP + 10MP Quad Camera',
      battery: '5000 mAh, 45W charging',
      storage: '256GB / 512GB / 1TB',
      ram: '12GB LPDDR5X',
      weight: '232g'
    },
    vendors: {
      samsung: { basePrice: 1299, rating: 4.8, stock: 'In Stock', delivery: '2-3 Days', url: 'https://samsung.com' },
      amazon: { basePrice: 1199, rating: 4.5, stock: 'In Stock', delivery: '2 Days (Prime)', url: 'https://amazon.com' },
      bestbuy: { basePrice: 1149, rating: 4.7, stock: 'In Stock', delivery: 'Tomorrow', url: 'https://bestbuy.com' },
      walmart: { basePrice: 1210, rating: 4.4, stock: 'In Stock', delivery: '3 Days', url: 'https://walmart.com' },
      ebay: { basePrice: 1049, rating: 4.1, stock: 'In Stock (Open Box)', delivery: '4 Days', url: 'https://ebay.com' }
    }
  },
  {
    id: 'google-pixel-8-pro',
    name: 'Google Pixel 8 Pro',
    brand: 'Google',
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    msrp: 999,
    specs: {
      display: '6.7-inch Super Actua LTPO OLED, 120Hz',
      processor: 'Google Tensor G3 (4nm)',
      camera: '50MP Main + 48MP Ultra Wide + 48MP 5x Telephoto',
      battery: '5050 mAh, 30W charging',
      storage: '128GB / 256GB / 512GB / 1TB',
      ram: '12GB LPDDR5X',
      weight: '213g'
    },
    vendors: {
      google: { basePrice: 999, rating: 4.7, stock: 'In Stock', delivery: '3-4 Days', url: 'https://store.google.com' },
      amazon: { basePrice: 799, rating: 4.3, stock: 'In Stock', delivery: '2 Days (Prime)', url: 'https://amazon.com' },
      bestbuy: { basePrice: 749, rating: 4.5, stock: 'Low Stock', delivery: 'Tomorrow', url: 'https://bestbuy.com' },
      walmart: { basePrice: 849, rating: 4.1, stock: 'In Stock', delivery: '3 Days', url: 'https://walmart.com' },
      ebay: { basePrice: 620, rating: 4.3, stock: 'In Stock (Refurbished - Very Good)', delivery: '3-5 Days', url: 'https://ebay.com' }
    }
  },
  {
    id: 'oneplus-12',
    name: 'OnePlus 12',
    brand: 'OnePlus',
    image: 'https://images.unsplash.com/photo-1565630916779-e303be97b6f5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    msrp: 799,
    specs: {
      display: '6.82-inch 2K BOE X1 OLED, 120Hz',
      processor: 'Snapdragon 8 Gen 3 (4nm)',
      camera: '50MP Main + 48MP Ultra Wide + 64MP 3x Periscope',
      battery: '5400 mAh, 100W SuperVOOC charging',
      storage: '256GB / 512GB',
      ram: '12GB / 16GB LPDDR5X',
      weight: '220g'
    },
    vendors: {
      oneplus: { basePrice: 799, rating: 4.6, stock: 'In Stock', delivery: '3-5 Days', url: 'https://oneplus.com' },
      amazon: { basePrice: 699, rating: 4.4, stock: 'In Stock', delivery: '3 Days', url: 'https://amazon.com' },
      bestbuy: { basePrice: 699, rating: 4.5, stock: 'Out of Stock', delivery: 'Unavailable', url: 'https://bestbuy.com' },
      walmart: { basePrice: 749, rating: 4.0, stock: 'In Stock (Third-party seller)', delivery: '5 Days', url: 'https://walmart.com' },
      ebay: { basePrice: 580, rating: 4.2, stock: 'In Stock (New - Imported)', delivery: '6-8 Days', url: 'https://ebay.com' }
    }
  }
];

// Helper to clean search string
const cleanString = (str) => str.toLowerCase().replace(/[^a-z0-9]/g, '');

// Search or generate a phone configuration dynamically
export const getPhoneData = (query) => {
  const cleanQuery = cleanString(query);
  
  // Look for exact/partial match in predefined list
  const match = PREDEFINED_PHONES.find(
    p => cleanQuery.includes(cleanString(p.name)) || cleanString(p.name).includes(cleanQuery)
  );

  if (match) return match;

  // Otherwise, dynamically generate details using the query
  const brand = getBrandFromQuery(query);
  const name = capitalizeWords(query);
  const msrp = estimateMSRP(query);

  const specs = generateSpecs(brand, query);
  const vendors = generateVendors(msrp);

  return {
    id: `generated-${cleanString(query)}`,
    name,
    brand,
    image: getPlaceholderImage(brand),
    msrp,
    specs,
    vendors
  };
};

const getBrandFromQuery = (query) => {
  const lower = query.toLowerCase();
  if (lower.includes('iphone') || lower.includes('apple')) return 'Apple';
  if (lower.includes('samsung') || lower.includes('galaxy')) return 'Samsung';
  if (lower.includes('pixel') || lower.includes('google')) return 'Google';
  if (lower.includes('oneplus')) return 'OnePlus';
  if (lower.includes('xiaomi') || lower.includes('redmi')) return 'Xiaomi';
  if (lower.includes('motorola') || lower.includes('moto')) return 'Motorola';
  if (lower.includes('sony') || lower.includes('xperia')) return 'Sony';
  if (lower.includes('nothing')) return 'Nothing';
  return 'Generic';
};

const capitalizeWords = (str) => {
  return str.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
};

const estimateMSRP = (query) => {
  const lower = query.toLowerCase();
  let base = 699; // Default mid-range phone

  if (lower.includes('pro max') || lower.includes('ultra') || lower.includes('fold')) {
    base = 1299;
  } else if (lower.includes('pro') || lower.includes('plus') || lower.includes('flip')) {
    base = 999;
  } else if (lower.includes('lite') || lower.includes('se') || lower.includes('play') || lower.includes('a5') || lower.includes('a3')) {
    base = 399;
  } else if (lower.includes('fe') || lower.includes('t')) {
    base = 599;
  }
  
  // Random variance
  const variance = Math.floor(Math.random() * 100) - 50; // -50 to +50
  return Math.max(199, base + variance);
};

const generateSpecs = (brand, query) => {
  const lower = query.toLowerCase();
  const isPremium = lower.includes('pro') || lower.includes('ultra') || lower.includes('max') || lower.includes('fold');
  const isBudget = lower.includes('lite') || lower.includes('se') || lower.includes('play') || lower.includes('a3');

  let processor = 'Octa-Core Processor';
  if (brand === 'Apple') {
    processor = isPremium ? 'Apple A17 Pro (3nm)' : 'Apple A16 Bionic (4nm)';
  } else if (brand === 'Samsung') {
    processor = isPremium ? 'Snapdragon 8 Gen 3 for Galaxy' : 'Exynos 2400 / Snapdragon 8 Gen 3';
  } else if (brand === 'Google') {
    processor = 'Google Tensor G3';
  } else {
    processor = isPremium ? 'Snapdragon 8 Gen 3' : isBudget ? 'Snapdragon 6 Gen 1' : 'Snapdragon 7+ Gen 3';
  }

  return {
    display: isPremium ? '6.7-inch Super AMOLED / LTPO OLED, 120Hz HDR10+' : isBudget ? '6.1-inch LCD, 90Hz' : '6.5-inch OLED, 120Hz',
    processor,
    camera: isPremium ? '108MP / 200MP Main + Ultra-Wide + Periscope Zoom' : isBudget ? '50MP Main + 8MP Depth' : '64MP Dual Camera system',
    battery: isPremium ? '5000 mAh, 45W-100W Fast Charging' : isBudget ? '4000 mAh, 15W Charging' : '4700 mAh, 30W Fast Charging',
    storage: isPremium ? '256GB / 512GB / 1TB' : isBudget ? '64GB / 128GB' : '128GB / 256GB',
    ram: isPremium ? '12GB / 16GB' : isBudget ? '4GB / 6GB' : '8GB LPDDR5X',
    weight: isPremium ? '220g - 235g' : isBudget ? '170g - 185g' : '190g'
  };
};

const generateVendors = (msrp) => {
  // Generate prices slightly around msrp
  const createVendorOffer = (factor, rating, stock, delivery, urlDomain) => {
    const basePrice = Math.round(msrp * factor);
    return {
      basePrice,
      rating,
      stock,
      delivery,
      url: `https://${urlDomain}`
    };
  };

  return {
    official: createVendorOffer(1.0, 4.9, 'In Stock', '2-3 Days', 'store.brand.com'),
    amazon: createVendorOffer(0.92, 4.5, Math.random() > 0.1 ? 'In Stock' : 'Low Stock', '2 Days (Prime)', 'amazon.com'),
    bestbuy: createVendorOffer(0.94, 4.6, Math.random() > 0.15 ? 'In Stock' : 'Out of Stock', '2-3 Days', 'bestbuy.com'),
    walmart: createVendorOffer(0.93, 4.2, 'In Stock', '3-4 Days', 'walmart.com'),
    ebay: createVendorOffer(0.81, 4.0, 'In Stock (Refurbished / Open Box)', '4-6 Days', 'ebay.com')
  };
};

const getPlaceholderImage = (brand) => {
  const links = {
    'Apple': 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    'Samsung': 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    'Google': 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    'OnePlus': 'https://images.unsplash.com/photo-1565630916779-e303be97b6f5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    'Xiaomi': 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3'
  };
  return links[brand] || 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3';
};

// Generates step-by-step logs for agent simulation
export const generateAgentLogs = (phoneName, callback) => {
  const steps = [
    { type: 'info', agent: 'Orchestrator', message: `Initializing price search agent for "${phoneName}"...` },
    { type: 'info', agent: 'Orchestrator', message: 'Spawning Search Agent and Scraper sub-agents...' },
    { type: 'sub', agent: 'SearchAgent', message: `Searching web index for matches of "${phoneName}"...` },
    { type: 'sub', agent: 'SearchAgent', message: 'Found indexing candidates at Amazon, Best Buy, Walmart, Apple, and eBay.' },
    { type: 'spawn', agent: 'AmazonScraper', message: 'Navigating to amazon.com to extract listings...' },
    { type: 'spawn', agent: 'BestBuyScraper', message: 'Navigating to bestbuy.com to extract listings...' },
    { type: 'spawn', agent: 'WalmartScraper', message: 'Navigating to walmart.com to extract listings...' },
    { type: 'spawn', agent: 'EbayScraper', message: 'Navigating to ebay.com to extract listings...' },
    { type: 'crawl', agent: 'AmazonScraper', message: 'Scanning DOM tree... Found 14 matching products. Filtering by confidence rating...' },
    { type: 'crawl', agent: 'BestBuyScraper', message: 'DOM Loaded. Extracting item SKU: SKU-938204. Resolving specifications...' },
    { type: 'crawl', agent: 'WalmartScraper', message: 'Walmart API response received. Parsing details...' },
    { type: 'crawl', agent: 'EbayScraper', message: 'Matching seller ratings and product conditions (New, Open-Box, Refurbished)...' },
    { type: 'extract', agent: 'AmazonScraper', message: 'MATCH: Exact model found. Price: $X_AMZN. Stock status: Ready.' },
    { type: 'extract', agent: 'BestBuyScraper', message: 'MATCH: Spec matching successful (Storage & Color). Price: $X_BB. Stock status: Ready.' },
    { type: 'extract', agent: 'WalmartScraper', message: 'MATCH: Standard retail price: $X_WM. Third-party vendor checked.' },
    { type: 'extract', agent: 'EbayScraper', message: 'MATCH: Top-Rated Plus Seller listing found. Price: $X_EBAY. Condition: Refurbished.' },
    { type: 'info', agent: 'ValidationAgent', message: 'Normalizing details... Converting structural configuration (Storage/RAM) for fair comparison...' },
    { type: 'info', agent: 'ValidationAgent', message: 'Confidence verification complete. Data accuracy score: 98.7%.' },
    { type: 'info', agent: 'AnalystAgent', message: 'Analyzing deals... Computing discount margins vs official brand MSRP...' },
    { type: 'success', agent: 'Orchestrator', message: 'Aggregated pricing board constructed successfully!' }
  ];

  let currentStep = 0;
  
  const timer = setInterval(() => {
    if (currentStep < steps.length) {
      callback(steps[currentStep]);
      currentStep++;
    } else {
      clearInterval(timer);
    }
  }, 400);

  return () => clearInterval(timer);
};

// Generate price history for the last 90 days
export const generatePriceHistory = (basePrice) => {
  const points = [];
  const now = new Date();
  
  for (let i = 90; i >= 0; i -= 5) {
    const date = new Date(now);
    date.setDate(now.getDate() - i);
    
    // Create realistic cyclic variations and a general downward trend
    const trend = - (90 - i) * 0.15; // downward trend
    const cycle = Math.sin(i / 10) * 15; // cyclic waves
    const noise = Math.sin(i * 3) * 5; // daily noise
    
    const price = Math.round(basePrice + trend + cycle + noise);
    
    points.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      price: Math.max(100, price)
    });
  }
  
  return points;
};

// Global geographic currency and tax configurations
export const REGIONS = {
  'US-CA': { name: 'United States (California)', currency: 'USD', symbol: '$', rate: 1.0, taxPct: 8.25, label: '🇺🇸 US-CA (Tax: 8.25%)' },
  'US-DE': { name: 'United States (Delaware)', currency: 'USD', symbol: '$', rate: 1.0, taxPct: 0.0, label: '🇺🇸 US-DE (Tax: 0%)' },
  'UK': { name: 'United Kingdom', currency: 'GBP', symbol: '£', rate: 0.79, taxPct: 20.0, label: '🇬🇧 UK (VAT: 20% Inc)' },
  'DE': { name: 'Germany', currency: 'EUR', symbol: '€', rate: 0.92, taxPct: 19.0, label: '🇩🇪 Germany (VAT: 19% Inc)' },
  'IN': { name: 'India', currency: 'INR', symbol: '₹', rate: 83.2, taxPct: 18.0, label: '🇮🇳 India (GST: 18% Inc)' }
};

export const getRegionPriceDetails = (priceInUSD, regionId) => {
  const region = REGIONS[regionId] || REGIONS['US-CA'];
  const basePriceConverted = Math.round(priceInUSD * region.rate);
  
  let tax = 0;
  let finalPrice = basePriceConverted;
  
  if (regionId.startsWith('US')) {
    // US sales tax is added at checkout
    tax = Math.round(basePriceConverted * (region.taxPct / 100));
    finalPrice = basePriceConverted + tax;
  } else {
    // International regions include VAT/GST inside the list price
    tax = Math.round(basePriceConverted * (region.taxPct / (100 + region.taxPct)));
  }
  
  return {
    symbol: region.symbol,
    currency: region.currency,
    base: basePriceConverted,
    tax: tax,
    final: finalPrice,
    taxIncluded: !regionId.startsWith('US'),
    taxPct: region.taxPct
  };
};

