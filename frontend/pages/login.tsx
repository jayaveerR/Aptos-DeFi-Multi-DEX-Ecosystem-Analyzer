import { WalletSelector } from "@/components/WalletSelector";
import { useEffect, useState } from "react";

function Login() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-white-50 via-amber-50 to-orange-25 text-gray-900 flex flex-col relative overflow-hidden font-['Inter']">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-orange-200/40 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float"></div>
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-amber-200/40 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float animation-delay-2000"></div>
        <div className="absolute top-1/3 right-1/4 w-60 h-60 bg-yellow-200/30 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-float animation-delay-4000"></div>
      </div>

      {/* Shimmer Effect */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-100/20 to-transparent -skew-x-12 animate-shimmer"></div>
      </div>

      <header className="w-full border-b border-orange-200/30 glass-effect z-10 relative">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className={`flex items-center gap-4 transition-all duration-1000 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-6 opacity-0'}`}>
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl flex items-center justify-center shadow-lg shadow-orange-200/50">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent tracking-tight">
                DEX Analyzer
              </h1>
              <div className="w-12 h-0.5 bg-gradient-to-r from-orange-400 to-amber-400 rounded-full mt-1"></div>
            </div>
          </div>
          
          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-6 opacity-0'}`}>
            <WalletSelector />
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 py-12 relative z-10">
        <div className="w-full max-w-6xl text-center">
          {/* Main Hero Section */}
          <div className="mb-16 animate-fade-in-up">
            {/* Badge */}
            <div className={`inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/60 backdrop-blur-sm border border-orange-200/50 shadow-lg mb-12 transition-all duration-1000 delay-300 ${isVisible ? 'scale-100 opacity-100' : 'scale-75 opacity-0'}`}>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full animate-pulse"></span>
                <span className="text-sm font-semibold text-orange-700 tracking-wide">LIVE ON APTOS MAINNET</span>
              </div>
              <div className="w-12 h-0.5 bg-gradient-to-r from-orange-400 to-amber-400 rounded-full"></div>
              <span className="text-xs font-medium text-orange-600 bg-orange-100/50 px-2 py-1 rounded-full">v2.1.0</span>
            </div>

            {/* Main Title - Single Line */}
            <div className="mb-8">
              <h1 className={`text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-none mb-6 transition-all duration-1000 delay-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
                <span className="block">
                  <span className="bg-gradient-to-r from-orange-900 via-orange-700 to-amber-700 bg-clip-text text-transparent tracking-tighter hero-glow">
                    MULTI-DEX ANALYZER
                  </span>
                </span>
              </h1>
              
              {/* Underline Effect */}
              <div className={`w-48 h-1.5 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full mx-auto mt-8 mb-6 shadow-lg shadow-orange-200 transition-all duration-1000 delay-700 ${isVisible ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'}`}></div>
            </div>

            {/* Subtitle */}
            <p className={`text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-light tracking-wide transition-all duration-1000 delay-800 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}>
             Aptos Advanced cross-chain analytics and portfolio tracking across decentralized exchanges
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto mb-16">
            {[
              { 
                icon: '📊', 
                title: 'REAL-TIME ANALYTICS', 
                desc: 'Live market data and insights across multiple DEX platforms',
                color: 'from-orange-500 to-amber-500'
              },
              { 
                icon: '⚡', 
                title: 'INSTANT SWAPS', 
                desc: 'Optimized trade execution with best price routing',
                color: 'from-amber-500 to-yellow-500'
              },
              { 
                icon: '🔒', 
                title: 'SECURE', 
                desc: 'Non-custodial and privacy-focused architecture',
                color: 'from-orange-600 to-red-500'
              },
              { 
                icon: '📈', 
                title: 'PORTFOLIO TRACKING', 
                desc: 'Comprehensive performance and yield analytics',
                color: 'from-amber-600 to-orange-500'
              }
            ].map((feature, index) => (
              <div
                key={index}
                className={`group p-8 rounded-3xl bg-white/70 backdrop-blur-sm border border-orange-100/50 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 cursor-pointer animate-scale-in ${
                  isVisible ? 'opacity-100' : 'opacity-0'
                }`}
                style={{
                  animationDelay: `${900 + index * 150}ms`,
                  animationFillMode: 'both'
                }}
              >
                {/* Icon Container */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center shadow-lg mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <span className="text-2xl">{feature.icon}</span>
                </div>
                
                {/* Content */}
                <h3 className="font-bold text-gray-800 text-lg mb-3 group-hover:text-orange-600 transition-colors duration-300 tracking-tight">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed font-light">
                  {feature.desc}
                </p>
                
                {/* Hover Line */}
                <div className="w-0 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mt-4 mx-auto group-hover:w-full transition-all duration-500 rounded-full"></div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className={`max-w-2xl mx-auto transition-all duration-1000 delay-1200 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            <div className="flex flex-col sm:flex-row gap-5 justify-center items-center mb-8">
              <button className="px-10 py-4 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 group text-lg tracking-wide">
                <span className="flex items-center gap-3">
                  LAUNCH DASHBOARD
                  <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </button>
              
              <button className="px-10 py-4 bg-white/80 backdrop-blur-sm border border-orange-200 text-orange-600 hover:bg-orange-50 font-bold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 text-lg tracking-wide">
                EXPLORE DOCS
              </button>
            </div>
            
            {/* Stats */}
            <div className="flex flex-wrap justify-center gap-8 text-base text-gray-500 font-medium">
              {[
                { value: "1M+", label: "Transactions" },
                { value: "50K+", label: "Active Users" },
                { value: "15+", label: "DEXs Integrated" },
                { value: "$500M+", label: "Volume Analyzed" }
              ].map((stat, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-gradient-to-r from-orange-400 to-amber-400 rounded-full animate-pulse"></div>
                  <span className="text-gray-700 font-semibold">{stat.value}</span>
                  <span className="text-gray-500">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-orange-200/30 glass-effect relative z-10">
        <div className="max-w-7xl mx-auto px-6 py-6 text-center">
          <p className="text-sm text-gray-500 font-light tracking-wide">
            BUILT ON APTOS • SECURE • NON-CUSTODIAL • OPEN SOURCE
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Login;