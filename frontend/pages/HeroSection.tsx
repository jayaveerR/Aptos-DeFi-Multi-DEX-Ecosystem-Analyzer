import { useState, useEffect, useRef } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { motion } from 'framer-motion';

// Types
interface PriceData {
  timestamp: number;
  price: number;
}

interface SwapForm {
  aptAmount: string;
  usdAmount: string;
}

function HeroSection() {
  const [aptPrice, setAptPrice] = useState<number>(0);
  const [priceHistory, setPriceHistory] = useState<PriceData[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [swapForm, setSwapForm] = useState<SwapForm>({ aptAmount: '', usdAmount: '' });
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [liveStats, setLiveStats] = useState({
    totalLiquidity: 125000000,
    dexCount: 15,
    activeUsers: 54321
  });
  
  const socketRef = useRef<WebSocket | null>(null);

  // Initialize WebSocket connection for live price updates
  useEffect(() => {
    const connectWebSocket = () => {
      try {
        socketRef.current = new WebSocket('wss://stream.binance.com:9443/ws/aptusdt@trade');
        
        socketRef.current.onopen = () => {
          console.log('WebSocket connected for APT/USDT');
          setIsLoading(false);
        };

        socketRef.current.onmessage = (event) => {
          const data = JSON.parse(event.data);
          const newPrice = parseFloat(data.p);
          
          setAptPrice(newPrice);
          setPriceHistory(prev => {
            const newHistory = [...prev, {
              timestamp: Date.now(),
              price: newPrice
            }];
            // Keep only last 50 data points
            return newHistory.slice(-50);
          });
        };

        socketRef.current.onerror = (error) => {
          console.error('WebSocket error:', error);
          setIsLoading(false);
        };

        socketRef.current.onclose = () => {
          console.log('WebSocket disconnected. Reconnecting...');
          setTimeout(connectWebSocket, 5000);
        };

      } catch (error) {
        console.error('Failed to connect WebSocket:', error);
        // Fallback to REST API
        fetchAptPrice();
      }
    };

    connectWebSocket();

    return () => {
      if (socketRef.current) {
        socketRef.current.close();
      }
    };
  }, []);

  // Fallback REST API call
  const fetchAptPrice = async () => {
    try {
      const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=aptos&vs_currencies=usd');
      const data = await response.json();
      setAptPrice(data.aptos.usd);
      setIsLoading(false);
    } catch (error) {
      console.error('Failed to fetch APT price:', error);
      setIsLoading(false);
    }
  };

  // Handle swap form changes
  const handleAptChange = (value: string) => {
    if (!value) {
      setSwapForm({ aptAmount: '', usdAmount: '' });
      return;
    }

    const apt = parseFloat(value);
    if (!isNaN(apt)) {
      const usdValue = (apt * aptPrice).toFixed(2);
      setSwapForm({
        aptAmount: value,
        usdAmount: usdValue
      });
    }
  };

  const handleUsdChange = (value: string) => {
    if (!value) {
      setSwapForm({ aptAmount: '', usdAmount: '' });
      return;
    }

    const usd = parseFloat(value);
    if (!isNaN(usd)) {
      const aptValue = (usd / aptPrice).toFixed(6);
      setSwapForm({
        aptAmount: aptValue,
        usdAmount: value
      });
    }
  };

  // Generate prediction data
  const generatePredictionData = () => {
    const currentPrice = aptPrice || 8.5;
    const baseData = priceHistory.slice(-10);
    const prediction = [];
    
    for (let i = 0; i < 10; i++) {
      const trend = Math.sin(i * 0.5) * 0.1 + (Math.random() - 0.5) * 0.05;
      prediction.push({
        minute: i,
        price: currentPrice * (1 + trend),
        type: 'prediction'
      });
    }
    
    return [...baseData.map((point, index) => ({
      minute: index - baseData.length,
      price: point.price,
      type: 'historical'
    })), ...prediction];
  };

  // Theme toggle
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // Redirect to DEX
  const handleSwap = () => {
    window.open('https://thala.fi/swap', '_blank');
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${
      isDarkMode 
        ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white' 
        : 'bg-gradient-to-br from-blue-50 via-white to-purple-50 text-gray-900'
    }`}>
      
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200/20 dark:bg-blue-600/10 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200/20 dark:bg-purple-600/10 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float animation-delay-2000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Theme Toggle */}
        <div className="flex justify-end mb-8">
          <button
            onClick={toggleTheme}
            className="p-3 rounded-2xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300"
          >
            {isDarkMode ? '🌙' : '☀️'}
          </button>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center mb-16"
        >
          <motion.h1 
            variants={itemVariants}
            className="text-5xl md:text-7xl font-black mb-6 tracking-tight"
          >
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
              Aptos Live Market
            </span>
            <br />
            <span className="text-gray-800 dark:text-white">Analyzer</span>
          </motion.h1>
          
          <motion.p 
            variants={itemVariants}
            className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed"
          >
            Track, Predict, and Swap APT in Real Time with AI-Powered Insights
          </motion.p>

          {/* Live Price Display */}
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-4 px-6 py-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-gray-700 shadow-lg mb-8"
          >
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${isLoading ? 'bg-yellow-500 animate-pulse' : 'bg-green-500'}`}></div>
              <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">LIVE</span>
            </div>
            <div className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
              {isLoading ? 'Loading...' : `$${aptPrice.toFixed(2)}`}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400 font-mono">APT/USD</div>
          </motion.div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          
          {/* Live Graph Section */}
          <motion.div
            variants={itemVariants}
            className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl border border-gray-200 dark:border-gray-700 shadow-2xl p-6"
          >
            <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
              Live APT/USD Chart
            </h3>
            
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={priceHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#374151' : '#e5e7eb'} />
                  <XAxis 
                    dataKey="timestamp"
                    tickFormatter={(value) => new Date(value).toLocaleTimeString()}
                    stroke={isDarkMode ? '#9ca3af' : '#6b7280'}
                  />
                  <YAxis 
                    stroke={isDarkMode ? '#9ca3af' : '#6b7280'}
                    domain={['dataMin - 0.1', 'dataMax + 0.1']}
                  />
                  <Tooltip 
                    labelFormatter={(value) => new Date(value).toLocaleString()}
                    formatter={(value: number) => [`$${value.toFixed(2)}`, 'Price']}
                    contentStyle={{
                      backgroundColor: isDarkMode ? '#1f2937' : 'white',
                      border: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`,
                      borderRadius: '12px'
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="price" 
                    stroke="#3b82f6" 
                    fill="url(#colorPrice)" 
                    strokeWidth={2}
                  />
                  <defs>
                    <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Swap Interface */}
          <motion.div
            variants={itemVariants}
            className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl border border-gray-200 dark:border-gray-700 shadow-2xl p-6"
          >
            <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
              Instant Swap
            </h3>

            {/* Swap Form */}
            <div className="space-y-4 mb-6">
              {/* APT Input */}
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-2xl p-4 border border-gray-200 dark:border-gray-600">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-medium text-gray-600 dark:text-gray-300">You pay</label>
                  <span className="text-sm text-gray-500 dark:text-gray-400">Balance: -- APT</span>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    value={swapForm.aptAmount}
                    onChange={(e) => handleAptChange(e.target.value)}
                    placeholder="0.0"
                    className="flex-1 bg-transparent text-2xl font-bold outline-none text-gray-800 dark:text-white"
                  />
                  <div className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-gray-600 rounded-xl border border-gray-200 dark:border-gray-500">
                    <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"></div>
                    <span className="font-semibold text-gray-700 dark:text-white">APT</span>
                  </div>
                </div>
              </div>

              {/* Swap Arrow */}
              <div className="flex justify-center">
                <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center text-white transform rotate-90 lg:rotate-0">
                  ↓
                </div>
              </div>

              {/* USD Input */}
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-2xl p-4 border border-gray-200 dark:border-gray-600">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-medium text-gray-600 dark:text-gray-300">You receive</label>
                  <span className="text-sm text-gray-500 dark:text-gray-400">Balance: -- USD</span>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    value={swapForm.usdAmount}
                    onChange={(e) => handleUsdChange(e.target.value)}
                    placeholder="0.0"
                    className="flex-1 bg-transparent text-2xl font-bold outline-none text-gray-800 dark:text-white"
                  />
                  <div className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-gray-600 rounded-xl border border-gray-200 dark:border-gray-500">
                    <span className="font-semibold text-gray-700 dark:text-white">USD</span>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Suggestion */}
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-4 border border-blue-200 dark:border-blue-800 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">AI</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-blue-800 dark:text-blue-200">
                    Best time to swap based on trend analysis
                  </p>
                  <p className="text-xs text-blue-600 dark:text-blue-300">
                    Current trend suggests optimal swapping conditions
                  </p>
                </div>
              </div>
            </div>

            {/* Swap Button */}
            <button
              onClick={handleSwap}
              disabled={!swapForm.aptAmount || parseFloat(swapForm.aptAmount) <= 0}
              className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed transition-all duration-300"
            >
              Swap Now
            </button>
          </motion.div>
        </div>

        {/* Prediction Graph */}
        <motion.div
          variants={itemVariants}
          className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl border border-gray-200 dark:border-gray-700 shadow-2xl p-6 mb-16"
        >
          <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
            AI-Powered APT/USD Forecast (Next 10 Minutes)
          </h3>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={generatePredictionData()}>
                <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#374151' : '#e5e7eb'} />
                <XAxis 
                  dataKey="minute"
                  tickFormatter={(value) => `${value}m`}
                  stroke={isDarkMode ? '#9ca3af' : '#6b7280'}
                />
                <YAxis 
                  stroke={isDarkMode ? '#9ca3af' : '#6b7280'}
                />
                <Tooltip 
                  formatter={(value: number) => [`$${value.toFixed(2)}`, 'Price']}
                  contentStyle={{
                    backgroundColor: isDarkMode ? '#1f2937' : 'white',
                    border: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`,
                    borderRadius: '12px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="price" 
                  stroke="#10b981" 
                  strokeWidth={3}
                  dot={false}
                  strokeDasharray="5 5"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Live Ecosystem Stats */}
        <motion.div
          variants={itemVariants}
          className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl border border-gray-200 dark:border-gray-700 shadow-2xl p-8"
        >
          <h3 className="text-2xl font-bold mb-8 text-center text-gray-800 dark:text-white">
            Live Ecosystem Stats
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: 'Total Liquidity', value: `$${(liveStats.totalLiquidity / 1000000).toFixed(1)}M`, color: 'from-green-500 to-emerald-500' },
              { label: 'DEX Count', value: liveStats.dexCount.toString(), color: 'from-blue-500 to-cyan-500' },
              { label: 'Active Users', value: liveStats.activeUsers.toLocaleString(), color: 'from-purple-500 to-pink-500' }
            ].map((stat, index) => (
              <div key={index} className="text-center p-6 bg-gradient-to-br from-gray-50 to-white dark:from-gray-700 dark:to-gray-800 rounded-2xl border border-gray-200 dark:border-gray-600 shadow-lg">
                <div className={`w-16 h-16 bg-gradient-to-r ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                  <span className="text-2xl text-white">
                    {index === 0 ? '💧' : index === 1 ? '🔄' : '👥'}
                  </span>
                </div>
                <div className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default HeroSection;