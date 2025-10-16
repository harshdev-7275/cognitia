import React from 'react';

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  isLoading: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({
  value,
  onChange,
  onSend,
  isLoading,
}) => {
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };

  return (
    <div className=" px-4 lg:px-6 pb-4">
      <div className="max-w-4xl mx-auto">

        <div className="flex items-center space-x-2 lg:space-x-4">

          {/* Input Field */}
          <div className="flex-1 relative">
            <input
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Hey Genie! Whats the current price of Bitcoin?"
              className="w-full px-3 lg:px-4 py-3 lg:py-4 bg-gra border border-blue-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-sm lg:text-base"
              disabled={isLoading}
            />

            {/* Input Icons */}
            <div className="absolute right-3 lg:right-4 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
              <button className="p-1 text-gray-400 hover:text-white transition-colors">
                <svg className="w-4 h-4 lg:w-5 lg:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              </button>
              <button
                onClick={onSend}
                disabled={!value.trim() || isLoading}
                className={`p-2 lg:p-3 rounded-xl transition-all duration-200 ${!value.trim() || isLoading
                    ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                    : ''
                  }`}
              >
                {isLoading ? (
                  <svg className="w-4 h-4 lg:w-5 lg:h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4 lg:w-5 lg:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                )}
              </button>
            </div>
          </div>



        </div>
      </div>
    </div>
  );
};

export default ChatInput;

