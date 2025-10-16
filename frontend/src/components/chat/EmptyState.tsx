import React from 'react';

const EmptyState: React.FC = () => {
  const suggestedPrompts = [
    "Analyse BTC",
    "DeFi Yields",
    "Price History",
    "Trading Strategy",
    "Candle patterns"
  ];

  return (
    <div className="flex flex-col h-[500px] from-slate-900 via-slate-900  to-slate-950 items-center justify-center">
      {/* Genie Introduction */}
      <div className="min-h-screen bg-gradient-to-b flex flex-col items-center justify-center p-8">
      {/* Glowing container */}
      <div className="relative">
        {/* Outer glow layers */}
        <div className="absolute inset-0 bg-blue-600 opacity-20 blur-3xl rounded-full scale-150"></div>
        <div className="absolute inset-0 bg-blue-500 opacity-30 blur-2xl rounded-full scale-125"></div>
        
        {/* App icon */}
        <div className="relative  rounded-[3rem] shadow-2xl flex flex-col items-center justify-center ">
          {/* Text content */}
          <h1 className="text-6xl font-bold text-white mb-2">Genie</h1>
          <p className="text-sm text-gray-400 tracking-wide">powered by A∫ES</p>
        </div>
      </div>
      
      {/* Bottom text */}
      <h2 className="text-5xl font-semibold text-white mt-16">Chat with Genie</h2>
    </div>


    </div>
  );
};

export default EmptyState;

