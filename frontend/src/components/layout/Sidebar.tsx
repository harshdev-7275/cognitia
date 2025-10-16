import { HouseIcon, MessageSquareIcon } from 'lucide-react';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';


type NavigationItem = {
  id: string;
  icon: React.ReactNode;
  label: string;
  to: string;
};

const Sidebar: React.FC = () => {
  const [activeTab, setActiveTab] = useState('chat');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const navigate = useNavigate();

  const navigationItems = [
    { id: 'home', icon: <HouseIcon  size={20}/>, label: 'Home', to: '/'},
    { id: 'chat', icon: <MessageSquareIcon size={20} />, label: 'Chat' , to: '/chat-bot'},
  ];

  const handleNavigate = (item: NavigationItem) => {
    setActiveTab(item.id);
    navigate(item.to);
  };

  return (
    <div className="fixed left-0 top-0 h-full w-16 lg:w-20 flex flex-col items-center py-4 lg:py-6 z-50">
      <div className="flex flex-col items-center space-y-4 lg:space-y-6">
        {navigationItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleNavigate(item)}
            className={`rounded-lg  flex items-center justify-center  transition-all duration-200 hover: ${
              activeTab === item.id ? '' : ''
            }`}
            title={item.label}
          >
            <span className={`text-xs  font-extralight text-[#a5a3a3] cursor-pointer `}>{item.icon}</span>
          </button>
        ))}
      </div>

      <div className="mt-auto flex flex-col items-center space-y-3 lg:space-y-4">
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="w-10 h-10 lg:w-12 lg:h-12 rounded-lg flex items-center justify-center text-white hover:bg-gray-700 transition-all duration-200"
          title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          <span className="text-lg lg:text-xl">{isDarkMode ? '🌙' : '☀️'}</span>
        </button>
        <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
          <span className="text-white font-semibold text-sm lg:text-base">U</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
