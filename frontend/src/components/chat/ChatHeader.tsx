import React from 'react';

const ChatHeader: React.FC = () => {

  return (
    <div className=" px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-8">
            Chat With Genie
        </div>

        {/* Right side actions */}
        <div className="flex items-center space-x-4">

        </div>
      </div>
    </div>
  );
};

export default ChatHeader;

